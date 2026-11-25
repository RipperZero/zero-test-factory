declare module "@api.graphQL" {
  /** Internal type. DO NOT USE DIRECTLY. */
  type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
  /** Internal type. DO NOT USE DIRECTLY. */
  type Incremental<T> =
    | T
    | {
        [P in keyof T]?: P extends " $fragmentName" | "__typename"
          ? T[P]
          : never;
      };
  type DialysisCollaborationConfigQueryVariables = Exact<{
    [key: string]: never;
  }>;

  type DialysisCollaborationConfigQuery = {
    dialysisCollaborationConfig: {
      __typename: "DialysisCollaborationConfigRes";
      result: boolean;
      code: string;
      message: string;
      data: {
        __typename: "DialysisCollaborationConfig";
        id: string;
        isOptionEnabled: boolean;
        dialysisDocTypeCode: number;
      };
    };
  };

  type DialysisCollaborationEditConfigQueryVariables = Exact<{
    [key: string]: never;
  }>;

  type DialysisCollaborationEditConfigQuery = {
    dialysisCollaborationEditConfig: {
      __typename: "DialysisCollaborationEditConfigRes";
      result: boolean;
      code: string;
      message: string;
      data: {
        __typename: "DialysisCollaborationEditConfig";
        id: string;
        isFreeEditable: boolean;
        isChiefEditable: boolean;
        isSubjectiveEditable: boolean;
        isObjectiveEditable: boolean;
        isAssessmentEditable: boolean;
        isPlanEditable: boolean;
      };
    };
  };
}
