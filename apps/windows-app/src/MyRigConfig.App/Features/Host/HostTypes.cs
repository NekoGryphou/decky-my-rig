using MyRigConfig.Shared;
namespace MyRigConfig.Features.Host;

/// <param name="OffersTestModeOff">Whether the notice has a button that turns test mode off.</param>
public sealed record HostNotice(string Title, string Message, MessageTone Severity, bool OffersTestModeOff = false);

/// <summary>The dialogs the page shows for the view model's commands. Each returns the user's answer.</summary>
public interface IHostDialogs
{
    Task ShowPairingAsync(CancellationToken cancellationToken);
    Task<bool> ConfirmRemovalAsync(string name);
    /// <returns>The new name, or null when the user cancels.</returns>
    Task<string?> AskNameAsync(string current);
    /// <returns>The chosen port, or null when the user cancels.</returns>
    Task<int?> AskPortAsync(int current);
}

/// <summary>The port row of the service details.</summary>
/// <param name="Model">The page's view model, which the row reads and changes.</param>
public sealed record HostPortItem(HostViewModel Model);

/// <summary>The test mode row of the service details.</summary>
/// <param name="Model">The page's view model, which the row reads and changes.</param>
public sealed record HostTestModeItem(HostViewModel Model);

/// <summary>The page's first state is shown.</summary>
/// <param name="contentHeight">The height of the page's content in DIPs.</param>
public sealed class HostPageShownEventArgs(double contentHeight) : EventArgs
{
    /// <summary>The height of the page's content in DIPs.</summary>
    public double ContentHeight { get; } = contentHeight;
}
