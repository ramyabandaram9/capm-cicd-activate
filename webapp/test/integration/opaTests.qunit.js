/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["zctmsapp/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
