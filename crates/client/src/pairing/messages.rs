pub(super) const FAILED: &str = "Pairing did not complete. The rig may keep this pairing.";
pub(super) const CODE_INCORRECT: &str =
    "Pairing code is incorrect or the rig could not be verified.";
pub(super) const CODE_EXPIRED: &str = "Pairing code expired or closed. Generate a new code.";
pub(super) const UNREACHABLE: &str =
    "Rig is unreachable. Check that My Rig Host shows the service running on the rig.";
pub(super) const UNREACHABLE_FINISH: &str = "Rig is unreachable. The rig may keep this pairing.";
pub(super) const IDENTITY_CHANGED: &str = "Host identity changed. Generate a new pairing code.";
pub(super) const CODE_NOT_SHOWN: &str = "Rig could not show a pairing code.";
// ! The host refuses a full PC before it issues anything, so nothing is left behind.
pub(super) const DEVICE_LIMIT: &str =
    "This rig is at its device limit. Remove a paired device, then pair again.";
