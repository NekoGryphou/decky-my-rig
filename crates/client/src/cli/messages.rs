pub(super) const USAGE_TEXT: &str = "Usage:
  myrig list
  myrig status [NAME]
  myrig wake NAME
  myrig stop NAME [--yes]
  myrig pair HOST [--port PORT]
  myrig rename NAME NEW_NAME
  myrig remove NAME [--yes]
  myrig agent --store DIRECTORY
NAME is a saved rig's name or ID.";
pub(super) const NO_RIGS: &str = "No saved rigs.";
pub(super) const CODE_PROMPT: &str = "Enter the pairing code shown on the rig: ";
pub(super) const MAC_PROMPT: &str = "MAC address (for Wake-on-LAN): ";
pub(super) const CANCELLED: &str = "Cancelled.";
pub(super) const ONLINE: &str = "online";
pub(super) const SHUTTING_DOWN: &str = "shutting down";
pub(super) const OFFLINE: &str = "offline";
pub(super) const NOT_PAIRED: &str = "not paired any more; pair again";
pub(super) const IDENTITY_CHANGED: &str = "identity changed; pair again";
pub(super) const INCOMPATIBLE: &str = "incompatible; update My Rig Host";
pub(super) const SHUTDOWN_STUCK: &str =
    "A save is still waiting for another process to release the rig configuration.";
pub(super) const FORGOTTEN: &str = "The rig forgot this device.";
pub(super) const NOT_FORGOTTEN: &str =
    "The rig was unreachable. Remove this device in My Rig Host on the rig.";

pub(super) fn wake_failed(error: &dyn std::fmt::Display) -> String {
    format!("Wake-on-LAN failed: {error}")
}

pub(super) fn wake_sent(name: &str) -> String {
    format!("Wake-on-LAN packet sent to {name}.")
}

pub(super) fn stop_question(name: &str) -> String {
    format!("Shut down {name}?")
}

pub(super) fn test_shutdown(name: &str) -> String {
    format!("Test shutdown received by {name}; test mode keeps the rig on.")
}

pub(super) fn shutting_down(name: &str) -> String {
    format!("{name} is shutting down.")
}

pub(super) fn renamed_to(name: &str, new_name: &str) -> String {
    format!("Renamed {name} to {new_name}.")
}

pub(super) fn remove_question(name: &str) -> String {
    format!("Remove {name}?")
}

/// What `remove` says, with whether the rig also forgot this device.
pub(super) fn removed(name: &str, forgotten: bool) -> String {
    let forgot = if forgotten { FORGOTTEN } else { NOT_FORGOTTEN };
    format!("Removed {name}. {forgot}")
}
