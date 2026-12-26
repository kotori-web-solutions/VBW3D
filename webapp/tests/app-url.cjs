const address = process.env.APP?.trim();
if (!/^https?:\/\//i.test(address)) {
  throw new Error('Set APP to the HTTP or HTTPS URL of the deployed web app.');
}
const url = new URL(address);
url.hash = '';
module.exports = url.href;
