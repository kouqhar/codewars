function mongoIdToDate(id) {
  const res = id.slice(0, 6);
  const timestamp = parseInt(res, 16) * 1000;

  return res ? new Date(timestamp).toISOString() : null;
}

console.log(mongoIdToDate("6a094b50bcf86cd799439011")); // "2026-05-17T05:00:00.000Z".
// console.log(mongoIdToDate("695344eb1f4a4c1123042128")); // "2025-12-30T03:20:11.000Z".
// console.log(mongoIdToDate("386da62df34123ac54617e56")); // "2000-01-01T07:01:01.000Z".
// console.log(mongoIdToDate("69f571c3d7711807afd3dd55")); // "2026-05-02T03:38:43.000Z".
// console.log(mongoIdToDate("68adce01c0e1144d0a90295a")); // "2025-08-26T15:08:49.000Z".
