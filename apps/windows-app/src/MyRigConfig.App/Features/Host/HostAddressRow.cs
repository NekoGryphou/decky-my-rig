using CommunityToolkit.Mvvm.Input;
using MyRigConfig.Core.Host;

namespace MyRigConfig.Features.Host;

/// <summary>One of the PC's addresses in the service details.</summary>
/// <param name="address">The address the row shows.</param>
/// <param name="copy">Puts the row's value on the clipboard.</param>
public sealed class HostAddressRow(HostAddress address, Action<string> copy)
{
    /// <summary>The address the row shows.</summary>
    public HostAddress Address => address;

    /// <summary>The adapter type: Ethernet or Wi-Fi.</summary>
    public string Header => address.Kind == HostAddressKind.Ethernet ? HostMessages.EthernetLabel : HostMessages.WiFiLabel;

    /// <summary>The IP address, without the port.</summary>
    public string Value => address.Address;

    /// <summary>The row's name for assistive technology and its tooltip.</summary>
    public string CopyLabel => HostMessages.CopyAddressLabel(Header, Value);

    /// <summary>The UI Automation id of the row.</summary>
    public string CopyAutomationId => $"{HostPageConstants.CopyAutomationPrefix}{Value}";

    /// <summary>Copies the address.</summary>
    public IRelayCommand CopyCommand { get; } = new RelayCommand(() => copy(address.Address));
}
