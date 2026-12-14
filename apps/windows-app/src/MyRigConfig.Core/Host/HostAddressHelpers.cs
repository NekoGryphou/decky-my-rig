using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;

namespace MyRigConfig.Core.Host;

public static class HostAddressHelpers
{
    /// <summary>The addresses a Deck on the LAN can use: Ethernet first, then Wi-Fi, each in adapter
    /// order.</summary>
    public static IReadOnlyList<HostAddress> Select(IEnumerable<HostAdapter> adapters) =>
        [.. adapters
            .Where(adapter => adapter.Status == OperationalStatus.Up && !IsVirtual(adapter)
                && adapter.Gateways.Any(IsRoutableIpv4))
            .SelectMany(adapter => KindOf(adapter.Type) is { } kind
                ? adapter.Addresses.Where(IsRoutableIpv4).Select(address => new HostAddress(kind, address.ToString()))
                : [])
            // - OrderBy is stable, so adapters of one kind keep their order.
            .OrderBy(address => address.Kind)];

    private static HostAddressKind? KindOf(NetworkInterfaceType type) => type switch
    {
        NetworkInterfaceType.Ethernet or NetworkInterfaceType.GigabitEthernet or NetworkInterfaceType.FastEthernetT
            or NetworkInterfaceType.FastEthernetFx => HostAddressKind.Ethernet,
        NetworkInterfaceType.Wireless80211 => HostAddressKind.WiFi,
        _ => null,
    };

    private static bool IsVirtual(HostAdapter adapter) =>
        HostAddressConstants.VirtualMarkers.Any(marker => adapter.Name.Contains(marker, StringComparison.OrdinalIgnoreCase)
            || adapter.Description.Contains(marker, StringComparison.OrdinalIgnoreCase));

    // - An unset gateway reads as 0.0.0.0, and 169.254.x.x is the address Windows gives itself without DHCP.
    private static bool IsRoutableIpv4(IPAddress address) =>
        address.AddressFamily == AddressFamily.InterNetwork && !address.Equals(IPAddress.Any)
        && !(address.GetAddressBytes() is [169, 254, ..]);
}
