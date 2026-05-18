import { renderSkillPage, skillTitle } from "./_shared/skill";

const SLUG = "compose-first";

export default class ComposeFirst {
  data() {
    return {
      layout: "base.11ty.ts",
      permalink: `/${SLUG}/`,
      title: skillTitle(SLUG),
    };
  }

  render(): string {
    return renderSkillPage(SLUG);
  }
}
