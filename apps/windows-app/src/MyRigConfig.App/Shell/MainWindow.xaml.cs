using Microsoft.UI.Windowing;
using Microsoft.UI.Xaml;
using MyRigConfig.Core.Host;
using MyRigConfig.Features.Host;
using Windows.Graphics;

using static MyRigConfig.Shell.MainWindowConstants;

namespace MyRigConfig.Shell;

public sealed partial class MainWindow : Window
{
    private bool closing;
    private readonly OverlappedPresenter presenter = OverlappedPresenter.Create();
    private double limitScale;

    /// <summary>True once the window is hidden and waiting for a service action to finish.</summary>
    internal bool IsClosing => closing;

    public MainWindow()
    {
        InitializeComponent();
        ExtendsContentIntoTitleBar = true;
        SetTitleBar(AppTitleBar);

        // - Caption buttons follow the app theme, High Contrast changes included.
        var root = (FrameworkElement)Content;
        void UpdateCaptionTheme() => AppWindow.TitleBar.PreferredTheme = root.ActualTheme == ElementTheme.Light
            ? TitleBarTheme.Light : TitleBarTheme.Dark;
        root.ActualThemeChanged += (_, _) => UpdateCaptionTheme();
        UpdateCaptionTheme();

        AppWindow.SetIcon(ShellHelpers.IconPath(AppContext.BaseDirectory));
        var scale = GetDpiForWindow(WinRT.Interop.WindowNative.GetWindowHandle(this)) / 96.0;
        AppWindow.Resize(new SizeInt32((int)(DefaultWidth * scale), (int)(DefaultHeight * scale)));
        // ? The page is a narrow column of settings: a wider window only adds empty space, so only the height
        // ? changes. Maximizing would widen it.
        presenter.IsMaximizable = false;
        LimitWidth(scale);
        AppWindow.SetPresenter(presenter);
        root.Loaded += (_, _) => root.XamlRoot.Changed += (_, _) => FollowScale(root.XamlRoot.RasterizationScale);

        AppWindow.Closing += AppWindow_Closing;
        RootFrame.Navigate(typeof(HostPage));
        // - The window opens as tall as the first state of the page; after that the user sizes it, and the page
        // - scrolls when sections open.
        if (RootFrame.Content is HostPage page) page.FirstRefreshed += (_, shown) => FitHeight(shown.ContentHeight);
    }

    // ! The presenter limits are in pixels, so the width is set again for a display with another scale.
    private void FollowScale(double scale)
    {
        if (Math.Abs(scale - limitScale) < ScaleTolerance) return;
        LimitWidth(scale);
        AppWindow.Resize(new SizeInt32((int)(DefaultWidth * scale), AppWindow.Size.Height));
    }

    private void LimitWidth(double scale)
    {
        limitScale = scale;
        var width = (int)(DefaultWidth * scale);
        presenter.PreferredMinimumWidth = width;
        presenter.PreferredMaximumWidth = width;
        presenter.PreferredMinimumHeight = (int)(MinimumHeight * scale);
    }

    private void FitHeight(double contentHeight)
    {
        var workArea = DisplayArea.GetFromWindowId(AppWindow.Id, DisplayAreaFallback.Nearest).WorkArea;
        var scale = Content.XamlRoot.RasterizationScale;
        var height = ShellHelpers.FitHeight(AppTitleBar.ActualHeight + contentHeight, scale, workArea.Height);
        AppWindow.ResizeClient(new SizeInt32(AppWindow.ClientSize.Width, height));
        var bottom = workArea.Y + workArea.Height;
        if (AppWindow.Position.Y + AppWindow.Size.Height > bottom)
            AppWindow.Move(new PointInt32(AppWindow.Position.X, Math.Max(workArea.Y, bottom - AppWindow.Size.Height)));
    }

    // ! A restart cut in half (stopped but not started yet) would leave the PC unreachable, so the window hides and
    // ! only closes once the action has finished.
    private async void AppWindow_Closing(AppWindow sender, AppWindowClosingEventArgs args)
    {
        var pending = HostServiceControlService.Pending;
        if (pending.IsCompleted) return;
        args.Cancel = true;
        if (closing) return;
        closing = true;
        sender.Hide();
        await pending;
        Close();
    }
}
