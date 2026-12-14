//! Input rules and the public error type every client feature uses.
mod errors;
mod messages;
mod utils;

pub use errors::PublicError;
pub(crate) use messages::RIG_NOT_FOUND;
pub use utils::{
    normalize_host, normalize_mac, normalize_name, normalize_port, normalize_token, normalize_uuid,
    read_bounded,
};

#[cfg(test)]
mod tests;
