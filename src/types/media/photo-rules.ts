// What the photo rules look at (D-264): the API body and the editor form both fit this.
export type PhotoRuleInput = {
  status: string;
  colours: string[];
  photos: { colour: string }[];
};

export type PhotoRuleBroken = "colour" | "tooMany" | "missing";
