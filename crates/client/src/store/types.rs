use crate::platform::Platform;
use myrig_protocol::api::PcSettings;
use serde::{Deserialize, Serialize};
use std::{
    fmt,
    net::Ipv4Addr,
    path::PathBuf,
    sync::{Arc, Mutex, atomic::AtomicU64},
};
use uuid::Uuid;
use zeroize::Zeroize;

/// One process's handle on a settings directory. A lock on the directory keeps
/// writers in other processes out, and each write starts from disk.
pub struct Store {
    pub(super) directory: PathBuf,
    pub(super) platform: Arc<dyn Platform>,
    pub(super) cache: Mutex<Saved>,
    /// Counts changes to `cache` made by this store's own saves, so a read that
    /// started before one doesn't replace it with an older answer.
    pub(super) saves: AtomicU64,
}

/// What the settings file holds: the PCs and whether one was ever saved.
#[derive(Clone, Default, PartialEq, Eq)]
pub(super) struct Saved {
    pub(super) pcs: Vec<PcConfig>,
    /// Stays true once a PC was saved, even after every PC is deleted.
    pub(super) setup_seen: bool,
}

/// The paired host's identity and this client's credential for it.
#[derive(Clone, PartialEq, Eq)]
pub struct Authentication {
    pub host_id: Uuid,
    /// Wiped from memory on drop, like every other copy of a secret.
    pub token: zeroize::Zeroizing<String>,
    pub tls_pin: [u8; 32],
}

impl fmt::Debug for Authentication {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter
            .debug_struct("Authentication")
            .field("host_id", &self.host_id)
            .finish_non_exhaustive()
    }
}

/// A saved PC, normalized.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct PcConfig {
    pub id: Uuid,
    pub name: String,
    pub host: Ipv4Addr,
    pub port: u16,
    pub mac: String,
    pub authentication: Authentication,
}

/// The fields the UI shows and edits; the credential isn't one of them.
impl From<&PcConfig> for PcSettings {
    fn from(pc: &PcConfig) -> Self {
        Self {
            id: pc.id.to_string(),
            name: pc.name.clone(),
            host: pc.host.to_string(),
            port: pc.port,
            mac: pc.mac.clone(),
        }
    }
}

/// A new PC as the user entered it. The port has a default if it's left out.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct PcInput {
    pub name: String,
    pub host: String,
    pub port: Option<String>,
    pub mac: String,
}

/// An edit. Fields left out keep their saved values.
#[derive(Clone, Debug, Default, PartialEq, Eq)]
pub struct PcChanges {
    pub name: Option<String>,
    pub host: Option<String>,
    pub port: Option<String>,
    pub mac: Option<String>,
    pub authentication: Option<Authentication>,
}

/// `pcs.json`. serde rejects unknown and duplicate keys.
#[derive(Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
pub(super) struct StoredDocument {
    pub(super) schema_version: u64,
    pub(super) pcs: Vec<StoredPc>,
    /// Left out of the file while false, so a file without it stays as it is.
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    pub(super) setup_seen: bool,
}

#[derive(Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
pub(super) struct StoredPc {
    pub(super) id: String,
    pub(super) name: String,
    pub(super) host: String,
    pub(super) port: u16,
    pub(super) mac: String,
    pub(super) authentication: StoredAuthentication,
}

#[derive(Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
pub(super) struct StoredAuthentication {
    pub(super) host_id: String,
    pub(super) token: String,
    pub(super) tls_pin: String,
}

/// Wipes the token copy that encoding and decoding make.
impl Drop for StoredAuthentication {
    fn drop(&mut self) {
        self.token.zeroize();
    }
}
