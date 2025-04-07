export interface IToken {
  access_token: string;
  token_type: string;
  expires_in: number;
  expires_at: number;
  refresh_token: string;
  user: {
    id: string;
    aud: string;
    role: string;
    email: string;
    email_confirmed_at: string;
    phone: string;
    confirmation_sent_at: string;
    confirmed_at: string;
    last_sign_in_at: string;
    app_metadata: {
      provider: string;
      providers: string[];
    };
    user_metadata: {
      email: string;
      email_verified: boolean;
      phone_verified: boolean;
      sub: string;
    };
    identities: {
      identity_id: string;
      id: string;
      user_id: string;
      identity_data: {
        email: string;
        email_verified: boolean;
        phone_verified: boolean;
        sub: string;
      };
      provider: string;
      last_sign_in_at: string;
      created_at: string;
      updated_at: string;
      email: string;
    }[];
    created_at: string;
    updated_at: string;
    is_anonymous: boolean;
  };
}


export interface ITheme {
  id: string;
  display_name: string;
  is_system: boolean;
  user_id: string | null;
  created_at: string;
  priority: number;
  config: {
    fonts: {
      fontFamily1: string;
      fontFamily2: string;
    };
    typographyConfig: {
      heading: {
        fontFamily: string;
        fontWeight: number;
        fontSize: string;
        letterSpacing: string;
        paragraphSpacing: string;
        lineHeight: number;
        color: string;
        margin: string;
      };
      smallText: {
        fontFamily: string;
        fontWeight: number;
        fontSize: string;
        letterSpacing: string;
        paragraphSpacing: string;
        lineHeight: number;
        color: string;
        margin: string;
      };
      normalText: {
        fontFamily: string;
        fontWeight: number;
        fontSize: string;
        letterSpacing: string;
        paragraphSpacing: string;
        lineHeight: number;
        color: string;
        margin: string;
      };
      subheading: {
        fontFamily: string;
        fontWeight: number;
        fontSize: string;
        letterSpacing: string;
        paragraphSpacing: string;
        lineHeight: number;
        color: string;
        margin: string;
      };
    };
    lists: {
      bulletList: {
        color: string;
        margin: string;
      };
      orderedList: {
        color: string;
        margin: string;
      };
    };
    link: {
      color: string;
      textDecoration: string;
      textDecorationColor: string;
    };
    colors: {
      background1: string;
      background2: string;
      text1: string;
      text2: string;
      primaryAccent: string;
      secondaryAccent1: string | null;
      secondaryAccent2: string | null;
      secondaryAccent3: string | null;
    }[];
    roundness: {
      type: string;
    };
    cardStyleConfig: {
      background: string;
      borderColor: string | null;
      borderStyle: string | null;
      borderWidth: string | null;
      opacity: number;
      hasShadow: boolean | null;
    };
    elementAccentColors: {
      section: string;
      timeline: string;
      funnel: string;
      image: string;
      table: string;
    };
  };
}

export interface IVariant {
  id: string;
  slide_id: string;
  element_slide: {
    type: "AI_GENERATED_LAYOUT";
    elements: {
      id: string;
      type: "textbox";
      subtype: "mixed";
      array_index: number | null;
      row_index: number | null;
      relative_position: {
        top?: {
          element_id: string;
          delta: string;
        };
        left?: unknown;
      } | null;
      dimensions: {
        widthFraction: number | null;
        minHeight: string;
        manualHeight: number;
        height: number | null;
        width: number | null;
        paddingHorizontal: string;
        paddingVertical: string;
        shouldRecalculate: boolean;
        minGridColumnCount: number;
        gridColumnCount: number;
        horizontalAlignment: "center" | "left" | "right";
        verticalAlignment: "middle" | "top" | "bottom";
      };
      parent_id: string | null;
      preset_type: "textbox_basic";
      content: string;
      prose_mirror_content: unknown;
      background: {
        fill: unknown;
        outline: unknown;
      };
    }[][];
  };
  is_discarded: boolean;
  created_at: string;
}

export interface ISlide {
  id: string;
  presentation_id: string;
  slide_order: number;
  color_set_id: number;
  variants: IVariant[];
  created_at: string;
  active_variant_id: string | null;
  slide_outline: ISlideOutline;
  slide_context: string | null;
  slide_instructions: string | null;
  presentation_context: string | null;
  slide_status: "DEFAULT" | string;
}

export interface IPresentation {
  id: string;
  presentation_title: string;
  slides: ISlide[];
  created_at: string;
  has_calibrated_tone_and_verbosity: boolean;
  theme_id: string;
  default_color_set_id: number;
};

export interface IQuestion {
  id: string;
  presentation_id: string;
  question_type: "PRESENTATION_GOAL" | "AUDIENCE_INFORMATION" | "AUDIENCE_CURRENT_KNOWLEDGE";
  answer: string | null;
  created_at: string;
};

export interface IImage {
  file_path: string;
  url: string;
}

export interface IOutline {
  heading: string;
  slide_context: string;
  slide_instructions: string;
  images_on_slide: IImage[] | null;
}

export interface ISlideOutline {
  id: string;
  created_at: string;
  slide_id: string;
  slide_title: string;
  slide_context: string;
  slide_instructions: string;
  images_on_slide: IImage[] | null;
}