using System.Net.NetworkInformation;

namespace MyRigConfig.Core.Host;

public static class HostAddressService
{
    /// <summary>The adapters as Windows reports them now. An adapter that disappears while being
    /// read is skipped.</summary>
    public static IReadOnlyList<HostAdapter> Read()
    {
        List<HostAdapter> adapters = [];
        foreach (var adapter in NetworkInterface.GetAllNetworkInterfaces())
        {
            try
            {
                var properties = adapter.GetIPProperties();
                adapters.Add(new(adapter.Name, adapter.Description, adapter.NetworkInterfaceType, adapter.OperationalStatus,
                    [.. properties.GatewayAddresses.Select(gateway => gateway.Address)],
                    [.. properties.UnicastAddresses.Select(unicast => unicast.Address)]));
            }
            catch (NetworkInformationException) { }
        }
        return adapters;
    }
}
