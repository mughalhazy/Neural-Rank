const ADAPTER_NAME = "unifiedWorkflowLayerAdapter";

// This adapter does not call any external service. It surfaces the cross-module
// results that the orchestrator places in context after running all other modules.
// When run standalone (no orchestration context), it returns an empty but valid result.
async function collect(context = {}) {
  const moduleResults =
    context.moduleResults ||
    context.orchestrationResults ||
    context.allModuleResults ||
    [];

  if (!Array.isArray(moduleResults) || moduleResults.length === 0) {
    return {
      status: "integration_incomplete",
      moduleKey: "unified_workflow_layer",
      reason: "No module results in context. Run via the full pipeline (Run All Modules) to populate cross-module synthesis.",
      moduleResults: [],
    };
  }

  return {
    status: "integration_connected",
    moduleResults,
  };
}

module.exports = {
  adapterName: ADAPTER_NAME,
  supportsCollection: false,
  isImplemented: true,
  collect,
};
