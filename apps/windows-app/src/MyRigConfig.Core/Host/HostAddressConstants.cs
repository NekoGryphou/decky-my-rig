namespace MyRigConfig.Core.Host;

internal static class HostAddressConstants
{
    // - Name fragments of adapters a Deck can't reach: virtual switches, VPN taps and loopback.
    internal static readonly string[] VirtualMarkers =
        ["Hyper-V", "vEthernet", "WSL", "VirtualBox", "VMware", "TAP", "Loopback", "Virtual"];
}
