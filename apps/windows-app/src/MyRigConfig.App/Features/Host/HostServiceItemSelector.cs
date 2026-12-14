using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;

namespace MyRigConfig.Features.Host;

/// <summary>Picks the template of a service detail row from the row's type.</summary>
public sealed partial class HostServiceItemSelector : DataTemplateSelector
{
    /// <summary>The template of an address row.</summary>
    public DataTemplate? Address { get; set; }

    /// <summary>The template of the port row.</summary>
    public DataTemplate? Port { get; set; }

    /// <summary>The template of the test mode row.</summary>
    public DataTemplate? TestMode { get; set; }

    protected override DataTemplate? SelectTemplateCore(object item) => item switch
    {
        HostAddressRow => Address,
        HostPortItem => Port,
        HostTestModeItem => TestMode,
        _ => null,
    };

    protected override DataTemplate? SelectTemplateCore(object item, DependencyObject container) => SelectTemplateCore(item);
}
