using System.Collections.ObjectModel;
using MyRigConfig.Core.Host;

namespace MyRigConfig.Features.Host;

// - The service's detail rows: the addresses, port and test mode under the status.
public partial class HostViewModel
{
    /// <summary>The service's detail rows: the PC's addresses (Ethernet first, none while the port is unknown), then
    /// the port and test mode.</summary>
    public ObservableCollection<object> ServiceItems { get; } = [];
    private readonly HostPortItem portItem;
    private readonly HostTestModeItem testModeItem;

    /// <summary>The first address, shown on the service header; empty while the port is unknown.</summary>
    public string MainAddress => ServiceItems.OfType<HostAddressRow>().FirstOrDefault()?.Value ?? "";

    /// <summary>Puts text on the clipboard; set by the page.</summary>
    internal Action<string> CopyText { get; set; } = _ => { };

    // ? Listing the adapters can take a while with many virtual ones, and it runs on every refresh, so it stays off
    // ? the UI thread.
    private async Task UpdateAddressesAsync(CancellationToken cancellationToken)
    {
        // ? Without a port the service isn't answering, so its addresses would be no use.
        var adapters = CurrentPort is not null ? await Task.Run(ReadAdapters, cancellationToken) : [];
        cancellationToken.ThrowIfCancellationRequested();
        var rows = HostAddressHelpers.Select(adapters).Select(address => new HostAddressRow(address, text => CopyText(text))).ToList();
        // ? Only the address rows are replaced, and only when the set changed, so focus survives periodic refreshes
        // ? and stays on the port and test mode rows.
        var current = ServiceItems.OfType<HostAddressRow>().ToList();
        if (current.Select(row => row.Address).SequenceEqual(rows.Select(row => row.Address))) return;
        foreach (var row in current) ServiceItems.Remove(row);
        for (var index = 0; index < rows.Count; index++) ServiceItems.Insert(index, rows[index]);
        OnPropertyChanged(nameof(MainAddress));
    }

    // ! The adapters failing to list says nothing about the service, so it only hides the addresses. Left to the
    // ! refresh, the Win32 error would mark the service unavailable.
    private IReadOnlyList<HostAdapter> ReadAdapters()
    {
        try { return readAdapters(); }
        catch (System.Net.NetworkInformation.NetworkInformationException) { return []; }
    }
}
