use super::fixtures::{PIN, SAVED_FILE, TOKEN_A, TOKEN_B, authentication, fixture, input, rename};
use crate::platform::fixtures::platform;
use crate::store::Store;
use std::fs;
use std::net::Ipv4Addr;

fn seen(store: &Store) -> bool {
    store.with_saved(|_, seen| seen)
}

#[test]
fn input_is_normalized_and_debug_hides_credentials() {
    let fixture = fixture();
    let pc = fixture
        .store
        .add(input(" Gaming PC "), authentication(TOKEN_A, PIN))
        .unwrap();
    assert_eq!(
        (pc.name.as_str(), pc.host, pc.port, pc.mac.as_str()),
        (
            "Gaming PC",
            Ipv4Addr::new(192, 168, 1, 40),
            47991,
            "AA:BB:CC:DD:EE:FF"
        )
    );
    let debug = format!("{pc:?}");
    assert!(
        !debug.contains(TOKEN_A) && !debug.contains("1212"),
        "{debug}"
    );
}

#[test]
fn first_run_and_multi_pc_roundtrip() {
    let fixture = fixture();
    assert!(fixture.store.configs().is_empty());
    assert!(!fixture.file().exists());
    let first = fixture
        .store
        .add(input("Gaming PC"), authentication(TOKEN_A, PIN))
        .unwrap();
    let mut other = input("Gaming PC");
    other.port = Some(" 50000 ".to_owned());
    let second = fixture
        .store
        .add(other, authentication(TOKEN_B, PIN))
        .unwrap();
    assert_ne!(first.id, second.id);
    assert_eq!(second.port, 50000);
    assert_eq!(
        Store::open(&fixture.directory, platform())
            .unwrap()
            .configs(),
        vec![first, second]
    );
    assert_eq!(fixture.entries(), ["pcs.json"]);
}

#[test]
fn a_saved_file_is_rewritten_with_only_the_setup_flag_added() {
    let fixture = fixture();
    fs::write(fixture.file(), SAVED_FILE).unwrap();
    let store = Store::open(&fixture.directory, platform()).unwrap();
    let pcs = store.configs();
    assert_eq!(pcs.len(), 2);
    assert_eq!(pcs[0].name, "Salon – PC 🎮");
    assert_eq!(pcs[1].name, "Bureau \"x\" \\ y");
    assert_eq!(pcs[1].port, 50000);
    assert_eq!(pcs[0].authentication.tls_pin, PIN);
    // - Saving it again writes the same file, plus the flag a file with PCs gains.
    store.update(pcs[0].id, rename("Other")).unwrap();
    assert_ne!(fs::read(fixture.file()).unwrap(), SAVED_FILE);
    store.update(pcs[0].id, rename("Salon – PC 🎮")).unwrap();
    let mut expected = SAVED_FILE[..SAVED_FILE.len() - 1].to_vec();
    expected.extend_from_slice(br#","setup_seen":true}"#);
    assert_eq!(fs::read(fixture.file()).unwrap(), expected);
}

#[test]
fn setup_is_unseen_until_a_pc_is_saved_and_stays_seen_after_deleting_it() {
    let fixture = fixture();
    assert!(!seen(&fixture.store));
    assert!(!fixture.file().exists());
    let pc = fixture
        .store
        .add(input("Gaming PC"), authentication(TOKEN_A, PIN))
        .unwrap();
    assert!(seen(&fixture.store));
    fixture.store.delete(pc.id).unwrap();
    assert!(fixture.store.configs().is_empty() && seen(&fixture.store));
    // - A new process reads the flag from the file.
    assert!(seen(&Store::open(&fixture.directory, platform()).unwrap()));
}

#[test]
fn a_file_without_the_flag_keeps_setup_seen_after_its_pcs_are_deleted() {
    let fixture = fixture();
    fs::write(fixture.file(), SAVED_FILE).unwrap();
    let store = Store::open(&fixture.directory, platform()).unwrap();
    assert!(seen(&store));
    let pcs = store.configs();
    store.delete(pcs[0].id).unwrap();
    store.delete(pcs[1].id).unwrap();
    assert!(seen(&store));
    // - The flag is on disk, not only derived from the PCs.
    assert!(
        String::from_utf8_lossy(&fs::read(fixture.file()).unwrap()).contains("\"setup_seen\":true")
    );
}

#[test]
fn an_empty_file_without_the_flag_reads_as_unseen() {
    let fixture = fixture();
    fs::write(fixture.file(), br#"{"schema_version":2,"pcs":[]}"#).unwrap();
    assert!(!seen(&Store::open(&fixture.directory, platform()).unwrap()));
}
