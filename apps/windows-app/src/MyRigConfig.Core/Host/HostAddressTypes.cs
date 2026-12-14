using System.Net;
using System.Net.NetworkInformation;

namespace MyRigConfig.Core.Host;

public enum HostAddressKind { Ethernet, WiFi }

/// <summary>What the network stack says about one adapter; the selection works on these, not on
/// <see cref="NetworkInterface"/>.</summary>
public sealed record HostAdapter(string Name, string Description, NetworkInterfaceType Type, OperationalStatus Status,
    IReadOnlyList<IPAddress> Gateways, IReadOnlyList<IPAddress> Addresses);

/// <summary>An IPv4 address of this PC that a Deck can reach.</summary>
public sealed record HostAddress(HostAddressKind Kind, string Address);
