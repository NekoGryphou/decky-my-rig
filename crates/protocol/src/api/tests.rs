use super::{PcIssue, PcSettings, PcSnapshot, PowerState, SavedSettings, SnapshotFrame, TestStops};
use serde_json::json;

#[test]
fn snapshot_frames_have_the_plugin_shape() {
    let frame = SnapshotFrame {
        revision: 3,
        refreshed: true,
        pcs: vec![
            PcSnapshot {
                id: "a".into(),
                name: "PC".into(),
                state: PowerState::Online,
                issue: None,
            },
            PcSnapshot {
                id: "b".into(),
                name: "Other".into(),
                state: PowerState::Checking,
                issue: Some(PcIssue::Authentication),
            },
        ],
        test_stops: TestStops {
            count: 0,
            name: None,
        },
        closed: false,
    };
    assert_eq!(
        serde_json::to_value(&frame).unwrap(),
        json!({"revision":3,"refreshed":true,"pcs":[
            {"id":"a","name":"PC","state":"online"},
            {"id":"b","name":"Other","state":"checking","issue":"authentication"}],
            "test_stops":{"count":0,"name":null},"closed":false})
    );
}

#[test]
fn saved_settings_match_the_plugin_contract() {
    let settings = SavedSettings {
        pcs: vec![PcSettings {
            id: "06e7c770-13b7-4bb5-8fd7-f789ee2599d0".into(),
            name: "Salon".into(),
            host: "192.168.1.40".into(),
            port: 47991,
            mac: "AA:BB:CC:DD:EE:FF".into(),
        }],
        setup_seen: true,
    };
    let contract: serde_json::Value = serde_json::from_str(include_str!(
        "../../../../tests/fixtures/plugin-api/saved-settings.json"
    ))
    .unwrap();
    assert_eq!(serde_json::to_value(&settings).unwrap(), contract);
}
