using System.Net;
using System.Net.NetworkInformation;
using MyRigConfig.Core.Host;

namespace MyRigConfig.Tests;

[TestClass]
public sealed class HostAddressTests
{
    private static HostAdapter Adapter(string address, NetworkInterfaceType type = NetworkInterfaceType.Ethernet,
        string name = "Ethernet", string description = "Intel adapter", OperationalStatus status = OperationalStatus.Up,
        string? gateway = "192.168.1.1") =>
        new(name, description, type, status, gateway is null ? [] : [IPAddress.Parse(gateway)], [IPAddress.Parse(address)]);

    private static string[] Select(params HostAdapter[] adapters) =>
        [.. HostAddressHelpers.Select(adapters).Select(a => $"{a.Kind} {a.Address}")];

    [TestMethod]
    public void EthernetComesBeforeWiFiAndAdapterOrderIsKept()
    {
        CollectionAssert.AreEqual(
            new[] { "Ethernet 192.168.1.20", "Ethernet 192.168.1.21", "WiFi 192.168.1.30", "WiFi 192.168.1.31" },
            Select(Adapter("192.168.1.30", NetworkInterfaceType.Wireless80211), Adapter("192.168.1.20"),
                Adapter("192.168.1.31", NetworkInterfaceType.Wireless80211),
                Adapter("192.168.1.21", NetworkInterfaceType.GigabitEthernet)));
    }

    [TestMethod]
    public void OnlyConnectedAdaptersWithAnIpv4GatewayAreKept()
    {
        CollectionAssert.AreEqual(Array.Empty<string>(), Select(
            Adapter("192.168.1.20", status: OperationalStatus.Down),
            Adapter("192.168.1.21", gateway: null),
            Adapter("192.168.1.22", gateway: "0.0.0.0"),
            Adapter("192.168.1.23", gateway: "fe80::1"),
            Adapter("192.168.1.24", NetworkInterfaceType.Loopback),
            Adapter("192.168.1.25", NetworkInterfaceType.Ppp)));
    }

    [TestMethod]
    [DataRow("vEthernet (WSL)", "Hyper-V Virtual Ethernet Adapter")]
    [DataRow("Ethernet 2", "VirtualBox Host-Only Ethernet Adapter")]
    [DataRow("VMware Network Adapter VMnet8", "VMware Virtual Ethernet Adapter")]
    [DataRow("Local Area Connection", "TAP-Windows Adapter V9")]
    [DataRow("Ethernet 3", "wsl bridge")]
    public void VirtualAdaptersAreSkippedWhateverTheCase(string name, string description)
    {
        CollectionAssert.AreEqual(Array.Empty<string>(), Select(Adapter("172.20.0.1", name: name.ToUpperInvariant(), description: description)));
        CollectionAssert.AreEqual(Array.Empty<string>(), Select(Adapter("172.20.0.1", name: name, description: description)));
    }

    [TestMethod]
    public void LinkLocalAndIpv6AddressesAreSkipped()
    {
        var adapter = Adapter("169.254.3.4") with
        {
            Addresses = [IPAddress.Parse("169.254.3.4"), IPAddress.Parse("fe80::1"), IPAddress.Parse("192.168.1.20")],
        };
        CollectionAssert.AreEqual(new[] { "Ethernet 192.168.1.20" }, Select(adapter));
    }
}
