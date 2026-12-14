using System.Net;
using System.Net.NetworkInformation;
using MyRigConfig.Core.Host;
using MyRigConfig.Features.Host;

namespace MyRigConfig.Tests;

[TestClass]
public sealed class HostAddressRowTests
{
    private static HostAdapter Adapter(string address, NetworkInterfaceType type) =>
        new("Adapter", "Adapter", type, OperationalStatus.Up, [IPAddress.Parse("192.168.1.1")], [IPAddress.Parse(address)]);

    private static HostViewModel Model(List<HostAdapter> adapters, bool running = true) =>
        TestHost.Model(TestHost.Client(_ => null),
            diagnostics: _ => Task.FromResult(new HostObservation(
                running ? ServiceState.Running : ServiceState.Stopped, running ? TestHost.Status() : null, null)),
            adapters: () => adapters);

    private static HostAddressRow[] Rows(HostViewModel model) => model.ServiceItems.OfType<HostAddressRow>().ToArray();

    [TestMethod]
    public async Task RowsShowTheAddressWithoutThePortInOrder()
    {
        var model = Model([Adapter("192.168.1.30", NetworkInterfaceType.Wireless80211), Adapter("192.168.1.20", NetworkInterfaceType.Ethernet)]);
        await model.RefreshCommand.ExecuteAsync(null);
        CollectionAssert.AreEqual(new[] { "Ethernet", "Wi-Fi" }, Rows(model).Select(row => row.Header).ToArray());
        CollectionAssert.AreEqual(new[] { "192.168.1.20", "192.168.1.30" }, Rows(model).Select(row => row.Value).ToArray());
    }

    [TestMethod]
    public async Task RowsAreKeptWhenNothingChangedAndRebuiltWhenItDid()
    {
        var adapters = new List<HostAdapter> { Adapter("192.168.1.20", NetworkInterfaceType.Ethernet) };
        var model = Model(adapters);
        await model.RefreshCommand.ExecuteAsync(null);
        var first = Rows(model)[0];
        await model.RefreshQuietlyAsync(CancellationToken.None);
        Assert.AreSame(first, Rows(model)[0]);
        adapters[0] = Adapter("192.168.1.21", NetworkInterfaceType.Ethernet);
        await model.RefreshQuietlyAsync(CancellationToken.None);
        Assert.AreEqual("192.168.1.21", Rows(model).Single().Value);
    }

    [TestMethod]
    public async Task NewAddressesLeaveThePortAndTestModeRowsInPlace()
    {
        var adapters = new List<HostAdapter> { Adapter("192.168.1.20", NetworkInterfaceType.Ethernet) };
        var model = Model(adapters);
        await model.RefreshCommand.ExecuteAsync(null);
        List<object> removed = [];
        model.ServiceItems.CollectionChanged += (_, args) =>
        {
            Assert.AreNotEqual(System.Collections.Specialized.NotifyCollectionChangedAction.Reset, args.Action);
            removed.AddRange(args.OldItems?.Cast<object>() ?? []);
        };
        adapters[0] = Adapter("192.168.1.21", NetworkInterfaceType.Ethernet);
        await model.RefreshQuietlyAsync(CancellationToken.None);
        Assert.IsTrue(removed.All(item => item is HostAddressRow));
        Assert.IsInstanceOfType<HostPortItem>(model.ServiceItems[1]);
    }

    [TestMethod]
    public async Task AdaptersThatCannotBeListedOnlyHideTheAddresses()
    {
        var model = TestHost.Model(TestHost.Client(_ => null),
            diagnostics: _ => Task.FromResult(new HostObservation(ServiceState.Running, TestHost.Status(), null)),
            adapters: () => throw new NetworkInformationException(5));
        await model.RefreshCommand.ExecuteAsync(null);
        Assert.AreEqual(ServiceState.Running, model.ServiceState);
        Assert.AreEqual(0, Rows(model).Length);
    }

    [TestMethod]
    public async Task ARowsNameIncludesItsAddress()
    {
        var model = Model([Adapter("192.168.1.20", NetworkInterfaceType.Ethernet)]);
        await model.RefreshCommand.ExecuteAsync(null);
        Assert.AreEqual("Copy Ethernet address 192.168.1.20", Rows(model).Single().CopyLabel);
    }

    [TestMethod]
    public async Task NoRowsWhileThePortIsUnknown()
    {
        var model = Model([Adapter("192.168.1.20", NetworkInterfaceType.Ethernet)], running: false);
        await model.RefreshCommand.ExecuteAsync(null);
        Assert.AreEqual(0, Rows(model).Length);
        Assert.AreEqual("", model.MainAddress);
    }

    [TestMethod]
    public async Task TheFirstAddressIsTheMainOne()
    {
        var model = Model([Adapter("192.168.1.30", NetworkInterfaceType.Wireless80211), Adapter("192.168.1.20", NetworkInterfaceType.Ethernet)]);
        List<string?> notified = [];
        model.PropertyChanged += (_, args) => notified.Add(args.PropertyName);
        await model.RefreshCommand.ExecuteAsync(null);
        Assert.AreEqual("192.168.1.20", model.MainAddress);
        Assert.IsTrue(notified.Contains(nameof(HostViewModel.MainAddress)));
    }

    [TestMethod]
    public async Task TheServiceDetailsListTheAddressesThenPortAndTestMode()
    {
        var model = Model([Adapter("192.168.1.30", NetworkInterfaceType.Wireless80211), Adapter("192.168.1.20", NetworkInterfaceType.Ethernet)]);
        CollectionAssert.AreEqual(new[] { typeof(HostPortItem), typeof(HostTestModeItem) },
            model.ServiceItems.Select(item => item.GetType()).ToArray());
        await model.RefreshCommand.ExecuteAsync(null);
        CollectionAssert.AreEqual(new object[] { Rows(model)[0], Rows(model)[1] },
            model.ServiceItems.Take(2).ToArray());
        CollectionAssert.AreEqual(new[] { typeof(HostPortItem), typeof(HostTestModeItem) },
            model.ServiceItems.Skip(2).Select(item => item.GetType()).ToArray());
    }

    [TestMethod]
    public async Task CopyingARowSendsItsValueToTheClipboard()
    {
        var model = Model([Adapter("192.168.1.20", NetworkInterfaceType.Ethernet)]);
        List<string> copied = [];
        model.CopyText = copied.Add;
        await model.RefreshCommand.ExecuteAsync(null);
        Rows(model)[0].CopyCommand.Execute(null);
        CollectionAssert.AreEqual(new[] { "192.168.1.20" }, copied);
    }
}
