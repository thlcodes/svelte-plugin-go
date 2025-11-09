/** @returns {import("svelte/types").PreprocessorGroup} */
function preprocess() {
  return {
    name: "svelte-plugin-go-script",
    script({ content, filename,  attributes } = input) {
      if (!(attributes.type ?? "").includes("go")) return { code: content };
      return { code: "export let ABC = 125;", attributes: { module: true }, dependencies: [] }
    }
  }
}

export default preprocess;
