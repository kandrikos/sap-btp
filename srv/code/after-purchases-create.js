/**
 * The custom logic to calculate reward points for each purchase, updating the total purchase value and total reward points of the related customer.
 * @After(event = { "CREATE" }, entity = "my_projectSrv.Purchases")
 * @param {(Object|Object[])} results - For the After phase only: the results of the event processing
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
*/
module.exports = async function(results, request) {
	// Your code here
}