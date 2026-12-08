'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchByImage: { path: "/rest/google_lens_search", method: "POST" },
};

/** 이미지로 검색 */
function searchByImage(input, options) {
	return request(OPS.searchByImage, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchByImage: bind(searchByImage),
	};
}

module.exports = searchByImage;
module.exports.default = searchByImage;
Object.assign(module.exports, { searchByImage, createClient, ApickError });
