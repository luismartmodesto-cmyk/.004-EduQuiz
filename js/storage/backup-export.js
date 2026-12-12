(function (root, factory) {
  const backup = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = backup;
  }
  root.EduQuizBackupExport = backup;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function createJson(state) {
    return JSON.stringify(state, null, 2);
  }

  function downloadJson(state, filename, documentObject, URLObject) {
    if (!documentObject || !URLObject) {
      throw new Error("Download de arquivo indisponível.");
    }

    const blob = new Blob([createJson(state)], { type: "application/json" });
    const url = URLObject.createObjectURL(blob);
    const link = documentObject.createElement("a");
    link.href = url;
    link.download =
      filename || `eduquiz-backup-${new Date().toISOString().slice(0, 10)}.json`;
    documentObject.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URLObject.revokeObjectURL(url), 1000);
  }

  return { createJson, downloadJson };
});
