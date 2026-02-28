/**
 * The custom logic to deduct the redemption amount from the customer's total reward points and add that to their total redeemed points before creating a redemption.
 * @Before(event = { "CREATE" }, entity = "my_projectSrv.Redemptions")
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
*/
module.exports = async function(request) {
	// Your code here
}