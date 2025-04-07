// import { v4 } from "uuid";
// import { agent } from "./http-agent";
// import type { IImage, IOutline, IPresentation, IQuestion, ISlide, ITheme, IToken, IVariant } from "./interfaces";
// import { wsAgent } from "./ws-agent";
// import FormData from "form-data";
// import { Buffer } from "buffer";
// import axios from "axios";
// import mime from "mime-types";

// const Login = async ({
//   email,
//   password
// }: {
//   email: string,
//   password: string
// }) => {
//   const response = await agent.Post<IToken>(
//     "/token?grant_type=password",
//     {
//       email,  
//       password,
//       gotrue_meta_security: {}
//     },
//     {
//       baseURL: "https://api.getalai.com/auth/v1",
//       headers: {
//         ApiKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzY2hvdHRoamdsamJ4amVyY3puIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTAxMTI0NzYsImV4cCI6MjAyNTY4ODQ3Nn0.3pZ7fQ9qWjBcX-oSLJ37P4D9ojrdTF1zdI1B4ONcxrE"
//       }
//     }
//   );
//   return response.data;
// };

// const GetThemes = async () => {
//   const response = await agent.Post<ITheme[]>("/get-themes", {
//     url_token: null
//   });
//   return response.data;
// };

// const CreateNewPresentation = async (data: {
//   presentation_title: string,
//   theme_id: string
// }) => {
//   const response = await agent.Post<IPresentation>("/create-new-presentation", {
//     presentation_id: v4(),
//     presentation_title: data.presentation_title,
//     create_first_slide: true,
//     theme_id: data.theme_id,
//     default_color_set_id: 0
//   });
//   return response.data;
// };

// const UpdatePresentationTitle = async (data: {
//   presentation_id: string,
//   presentation_title: string
// }) => {
//   const response = await agent.Post<{
//     presentation_title: string
//   }>("/update-presentation-title", {
//     presentation_id: data.presentation_id,
//     presentation_title: data.presentation_title
//   });
//   return response.data;
// };

// const UpdatePresentationTheme = async (data: {
//   presentation_id: string,
//   theme_id: string
// }) => {
//   const response = await agent.Post<IPresentation>("/update-presentation-theme", {
//     presentation_id: data.presentation_id,
//     theme_id: data.theme_id
//   });
//   return response.data;
// };

// const GetPresentationQuestions = async ({
//   presentation_id
// }: {
//   presentation_id: string
// }) => {
//   const response = await agent.Get<IQuestion[]>(`/get-presentation-questions/${presentation_id}`);
//   return response.data;
// };

// const GenerateSlidesOutline = (data: {
//   presentation_id: string;
//   slide_order: number;
//   raw_context: string;
//   presentation_instructions: string;
//   slide_range: string; // e.g. "2-5"
//   presentation_questions: IQuestion[];
// }): Promise<{
//   first: IOutline | null;
//   remaining: IOutline[];
// }> => {
//   const {
//     presentation_id,
//     slide_order,
//     raw_context,
//     presentation_instructions,
//     slide_range,
//     presentation_questions,
//   } = data;
//   return new Promise((resolve, reject) => {
//     const socket = wsAgent.CreateSocket({
//       path: `wss://alai-standalone-backend.getalai.com/ws/generate-slides-outline`,
//     });

//     let outlines: (IOutline & {
//       order: number
//     })[] = [];
//     let timeout: NodeJS.Timeout;

//     // Extract upper bound from slide_range, e.g., "2-5" -> 5
//     const maxSlides = parseInt(slide_range.split("-")[1], 10);

//     const cleanupAndResolve = () => {
//       clearTimeout(timeout);
//       socket.close();
//       outlines = outlines.sort((a, b) => a.order - b.order).map((o) => {
//         const {
//           order,
//           ...rest
//         } = o;
//         return rest
//       }) as any;

//       resolve({
//         first: outlines[0] ?? null,
//         remaining: outlines.slice(1)
//       });
//     };

//     const startInactivityTimer = () => {
//       clearTimeout(timeout);
//       timeout = setTimeout(() => {
//         console.log("No response for 10 seconds, closing socket.");
//         cleanupAndResolve();
//       }, 10000);
//     };

//     socket.on("open", () => {
//       socket.send(
//         JSON.stringify({
//           auth_token: agent.authorization,
//           presentation_id,
//           slide_order,
//           raw_context,
//           presentation_instructions,
//           slide_range,
//           presentation_questions,
//         })
//       );
//       startInactivityTimer();
//     });

//     socket.on("message", (res: string) => {
//       try {
//         const data = JSON.parse(res);
//         outlines.push({ ...data, order: outlines.length });

//         if (outlines.length >= maxSlides) {
//           cleanupAndResolve();
//         } else {
//           startInactivityTimer();
//         }
//       } catch (err) {
//       }
//     });

//     socket.on("error", (err) => {
//       clearTimeout(timeout);
//       reject(err);
//     });

//     socket.on("close", (em) => {
//       cleanupAndResolve();
//       console.log("Websocket closed for GenerateSlidesOutline");
//       clearTimeout(timeout);
//     });
//   });
// };

// type Base64File = {
//   name: string;
//   dataUrl: string; // example: "data:image/png;base64,..."
// };

// export const dataUrlToBufferFile = ({ name, dataUrl }: Base64File) => {
//   const matches = dataUrl.match(/^data:(.+);base64,(.+)$/);
//   if (!matches || matches.length !== 3) {
//     throw new Error("Invalid base64 image format");
//   }

//   const mimeType = matches[1];
//   const base64Data = matches[2];
//   const buffer = Buffer.from(base64Data, "base64");

//   return {
//     buffer,
//     filename: name,
//     mimeType,
//   };
// };


// const UploadImagesFromURLs = async ({
//   imageUrls,
//   presentation_id,
// }: {
//   imageUrls: string[];
//   presentation_id: string;
// }) => {
//   const formData = new FormData();

//   for (const imageUrl of imageUrls) {
//     try {
//       const response = await axios.get(imageUrl, {
//         responseType: "arraybuffer",
//       });

//       const buffer = Buffer.from(response.data);
//       const contentType = response.headers["content-type"] || "application/octet-stream";
//       const extension = mime.extension(contentType) || "jpg";
//       const filename = `downloaded-${Date.now()}-${Math.random().toString(36).substring(2)}.${extension}`;

//       formData.append("files", buffer, {
//         filename,
//         contentType,
//       });
//     } catch (err) {
//     }
//   }

//   formData.append("upload_input", JSON.stringify({ presentation_id }));

//   const response = await agent.Post<{ images: IImage[] }>(
//     "/upload-images-for-slide-generation",
//     formData as any,
//     {
//       headers: {
//         ...formData.getHeaders(),
//       },
//     }
//   );

//   return response.data.images;
// };

// const CalibrateTone = async (data: {
//   presentation_id: string,
//   original_text: string,
//   tone_type: "CUSTOM" | "DEFAULT" | "PROFESIONAL" | "CASUAL" | "PERSUASIVE" | "INSPIRATIONAL" | "EDUCATIONAL" | "NARRATIVE" | "AUTHORITATIVE" | "TECHNICAL" | "EMPATHETIC" | "CUSTOM_TONE",
//   tone_instructions: string | null
// }) => {
//   const response = await agent.Post<string>("/calibrate-tone", {
//     ...data
//   });
//   return {
//     sample_text: response.data
//   };
// };

// const CalibrateVerbosity = async (data: {
//   presentation_id: string,
//   original_text: string,
//   verbosity_level: 0 | 1 | 2 | 3 | 4 | 5,
//   previous_verbosity_level: 0 | 1 | 2 | 3 | 4 | 5,
//   tone_type: "CUSTOM" | "DEFAULT" | "PROFESIONAL" | "CASUAL" | "PERSUASIVE" | "INSPIRATIONAL" | "EDUCATIONAL" | "NARRATIVE" | "AUTHORITATIVE" | "TECHNICAL" | "EMPATHETIC" | "CUSTOM_TONE",
//   tone_instructions: string | null
// }) => {
//   const response = await agent.Post<string>("/calibrate-verbosity", {
//     ...data
//   });
//   return {
//     sample_text: response.data
//   };
// };

// const CreateSlides = (data: {
//   presentation_id: string,
//   presentation_instructions: string,
//   raw_context: string,
//   slide_id: string,
//   slide_outlines: IOutline[],
//   starting_slide_order: number,
//   update_tone_verbosity_calibration_status: boolean
// }) => {
//   return new Promise<{
//     presentation: IPresentation | null,
//     slide: ISlide | null,
//     variants: IVariant[]
//   }>((resolve, reject) => {
//     const socket = wsAgent.CreateSocket({
//       path: `wss://alai-standalone-backend.getalai.com/ws/create-slides-from-outlines`
//     });

//     let timeout: NodeJS.Timeout;
//     let presentation: IPresentation | null = null;
//     let slide: ISlide | null = null;
//     let variants: IVariant[] = [];


//     const cleanupAndResolve = () => {
//       clearTimeout(timeout);
//       socket.close();
//       resolve({
//         presentation,
//         slide,
//         variants
//       });
//     };

//     const startInactivityTimer = () => {
//       clearTimeout(timeout);
//       timeout = setTimeout(() => {
//         console.log("No response for 10 seconds, closing socket.");
//         cleanupAndResolve();
//       }, 100000);
//     };

//     socket.on("open", () => {
//       const message = JSON.stringify({
//         auth_token: agent.authorization,
//         presentation_id: data.presentation_id,
//         slide_id: data.slide_id,
//         slide_outlines: data.slide_outlines,
//         raw_context: data.raw_context,
//         presentation_instructions: data.presentation_instructions,
//         starting_slide_order: 0,
//         update_tone_verbosity_calibration_status: true
//       });

//       socket.send(message);
//       console.log("Creating slides.");
//       startInactivityTimer();
//     });

//     socket.on("message", (res: string) => {
//       try {
//         const data = JSON.parse(res);

//         if (!presentation) {
//           presentation = data;
//         } else if (!slide) {
//           slide = data;
//         } else {
//           variants.push(data);
//         }

//         if (variants.length >= 4) {
//           console.log(`Received all 4 variants of the slide. Resolving.`);
//           cleanupAndResolve();
//         } else {
//           startInactivityTimer();
//         }
//       } catch (err) {
//         console.error("Failed to parse message:", err);
//       }
//     });

//     socket.on("error", (err) => {
//       console.error("WebSocket error:", err);
//       clearTimeout(timeout);
//       reject(err);
//     });

//     socket.on("close", (sm) => {
//       cleanupAndResolve();
//       clearTimeout(timeout);
//     });
//   });
// };

// const SetActiveVariant = async ({
//   slide_id,
//   variant_id
// }: {
//   slide_id: string,
//   variant_id: string
// }) => {
//   const response = await agent.Post<{
//     success: boolean,
//     slide_id: string,
//     active_variant_id: string
//   }>("/set-active-variant", {
//     slide_id,
//     variant_id
//   });
//   return response.data;
// }

// const UpdateSlideEntity = async (data: ISlide) => {
//   const response = await agent.Post<ISlide>("/update-slide-entity", {
//     ...data
//   });
//   return response.data;
// };

// const SetSlideStatus = async (data: {
//   slide_id: string,
//   slide_status: "DEFAULT" | "VARIANT_GENERATION_SELECTION" | string
// }) => {
//   const response = await agent.Post<{
//     slide_id: string,
//     slide_status: "DEFAULT" | "VARIANT_GENERATION_SELECTION" | string
//   }>("/set-slide-status", {
//     ...data
//   });
//   return response.data;
// };

// const PickSlideVariant = async (data: {
//   slide_id: string,
//   variant_id: string
// }) => {
//   const response = await agent.Post<{
//     slide_id: string,
//     variant_id: string
//   }>("/pick-slide-variant", {
//     ...data
//   });
//   return response.data;
// };

// const CreateAndStreamSlides = async (data: {
//   presentation_id: string,
//   slide_id: string,
//   slide_title: string,
//   slide_specific_context: string
//   images_on_slide: IImage[] | null,
//   additional_instructions: string,
//   layout_type: "AI_GENERATED_LAYOUT",
//   update_tone_verbosity_calibration_status: boolean,
// }) => {
//   return new Promise<{
//     slide: ISlide | null,
//     variants: IVariant[]
//   }>((resolve, reject) => {
//     const socket = wsAgent.CreateSocket({
//       path: `wss://alai-standalone-backend.getalai.com/ws/create-and-stream-slide-variants`
//     });

//     let timeout: NodeJS.Timeout;
//     let slide: ISlide | null = null;
//     let variants: IVariant[] = [];


//     const cleanupAndResolve = () => {
//       clearTimeout(timeout);
//       socket.close();
//       resolve({
//         slide,
//         variants
//       });
//     };

//     const startInactivityTimer = () => {
//       clearTimeout(timeout);
//       timeout = setTimeout(() => {
//         console.log("No response for 10 seconds, closing socket.");
//         cleanupAndResolve();
//       }, 100000);
//     };

//     socket.on("open", () => {
//       socket.send(
//         JSON.stringify({
//           auth_token: agent.authorization,
//           ...data
//         })
//       );
//       console.log("Sent message for CreateAndStreamSlides.");
//       startInactivityTimer();
//     });

//     socket.on("message", (res: string) => {
//       try {
//         const data = JSON.parse(res);

//         if (!slide) {
//           slide = data;
//         } else {
//           variants.push(data);
//         }

//         if (variants.length >= 4) {
//           console.log(`Received all 4 variants. Resolving.`);
//           cleanupAndResolve();
//         } else {
//           startInactivityTimer();
//         }
//       } catch (err) {
//         console.error("Failed to parse message:", err);
//       }
//     });

//     socket.on("error", (err) => {
//       console.error("WebSocket error:", err);
//       clearTimeout(timeout);
//       reject(err);
//     });

//     socket.on("close", () => {
//       console.log("WebSocket closed.");
//       cleanupAndResolve();
//       clearTimeout(timeout);
//     });
//   });
// };

// const MakePresentationShareable = async (data: {
//   presentation_id: string
// }) => {
//   const response = await agent.Post<string>("/upsert-presentation-share", {
//     presentation_id: data.presentation_id
//   });
//   return {
//     link: `https://app.getalai.com/view/${response.data}`
//   };
// };

// export const alai = {
//   access_token: null,
//   Login,
//   GetThemes,
//   CreateNewPresentation,
//   UpdatePresentationTitle,
//   UpdatePresentationTheme,
//   GetPresentationQuestions,
//   GenerateSlidesOutline,
//   UploadImagesFromURLs,
//   CalibrateTone,
//   CalibrateVerbosity,
//   CreateSlides,
//   SetActiveVariant,
//   UpdateSlideEntity,
//   SetSlideStatus,
//   PickSlideVariant,
//   CreateAndStreamSlides,
//   MakePresentationShareable
// };



import { v4 } from "uuid";
import { agent } from "./http-agent";
import type { IImage, IOutline, IPresentation, IQuestion, ISlide, ITheme, IToken, IVariant } from "./interfaces";
import { wsAgent } from "./ws-agent";
import FormData from "form-data";
import { Buffer } from "buffer";
import axios from "axios";
import mime from "mime-types";

const Login = async ({
  email,
  password
}: {
  email: string,
  password: string
}) => {
  console.log("Attempting user authentication");
  try {
    const response = await agent.Post<IToken>(
      "/token?grant_type=password",
      {
        email,
        password,
        gotrue_meta_security: {}
      },
      {
        baseURL: "https://api.getalai.com/auth/v1",
        headers: {
          ApiKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzY2hvdHRoamdsamJ4amVyY3puIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTAxMTI0NzYsImV4cCI6MjAyNTY4ODQ3Nn0.3pZ7fQ9qWjBcX-oSLJ37P4D9ojrdTF1zdI1B4ONcxrE"
        }
      }
    );
    console.log("Authentication successful");
    return response.data;
  } catch (error) {
    console.error("Authentication failed");
    throw error;
  }
};

const GetThemes = async () => {
  console.log("Fetching presentation themes");
  try {
    const response = await agent.Post<ITheme[]>("/get-themes", {
      url_token: null
    });
    console.log(`Successfully retrieved ${response.data.length} themes`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch themes");
    throw error;
  }
};

const CreateNewPresentation = async (data: {
  presentation_title: string,
  theme_id: string
}) => {
  console.log(`Creating new presentation: "${data.presentation_title}"`);
  try {
    const response = await agent.Post<IPresentation>("/create-new-presentation", {
      presentation_id: v4(),
      presentation_title: data.presentation_title,
      create_first_slide: true,
      theme_id: data.theme_id,
      default_color_set_id: 0
    });
    console.log(`Successfully created presentation with ID: ${response.data.id}`);
    return response.data;
  } catch (error) {
    console.error("Failed to create new presentation");
    throw error;
  }
};

const UpdatePresentationTitle = async (data: {
  presentation_id: string,
  presentation_title: string
}) => {
  console.log(`Updating title for presentation ID: ${data.presentation_id}`);
  try {
    const response = await agent.Post<{
      presentation_title: string
    }>("/update-presentation-title", {
      presentation_id: data.presentation_id,
      presentation_title: data.presentation_title
    });
    console.log("Successfully updated presentation title");
    return response.data;
  } catch (error) {
    console.error("Failed to update presentation title");
    throw error;
  }
};

const UpdatePresentationTheme = async (data: {
  presentation_id: string,
  theme_id: string
}) => {
  console.log(`Updating theme for presentation ID: ${data.presentation_id}`);
  try {
    const response = await agent.Post<IPresentation>("/update-presentation-theme", {
      presentation_id: data.presentation_id,
      theme_id: data.theme_id
    });
    console.log("Successfully updated presentation theme");
    return response.data;
  } catch (error) {
    console.error("Failed to update presentation theme");
    throw error;
  }
};

const GetPresentationQuestions = async ({
  presentation_id
}: {
  presentation_id: string
}) => {
  console.log(`Fetching questions for presentation ID: ${presentation_id}`);
  try {
    const response = await agent.Get<IQuestion[]>(`/get-presentation-questions/${presentation_id}`);
    console.log(`Successfully retrieved ${response.data.length} questions`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch presentation questions");
    throw error;
  }
};

const GenerateSlidesOutline = (data: {
  presentation_id: string;
  slide_order: number;
  raw_context: string;
  presentation_instructions: string;
  slide_range: string; // e.g. "2-5"
  presentation_questions: IQuestion[];
}): Promise<{
  first: IOutline | null;
  remaining: IOutline[];
}> => {
  const {
    presentation_id,
    slide_order,
    slide_range,
  } = data;
  
  console.log(`Generating slides outline for presentation ID: ${presentation_id}, range: ${slide_range}`);
  
  return new Promise((resolve, reject) => {
    const socket = wsAgent.CreateSocket({
      path: `wss://alai-standalone-backend.getalai.com/ws/generate-slides-outline`,
    });

    let outlines: (IOutline & {
      order: number
    })[] = [];
    let timeout: NodeJS.Timeout;

    // Extract upper bound from slide_range, e.g., "2-5" -> 5
    const maxSlides = parseInt(slide_range.split("-")[1], 10);
    console.log(`Expecting to generate ${maxSlides} slide outlines`);

    const cleanupAndResolve = () => {
      clearTimeout(timeout);
      socket.close();
      console.log(`Finalizing ${outlines.length} slide outlines`);
      outlines = outlines.sort((a, b) => a.order - b.order).map((o) => {
        const {
          order,
          ...rest
        } = o;
        return rest
      }) as any;

      resolve({
        first: outlines[0] ?? null,
        remaining: outlines.slice(1)
      });
    };

    const startInactivityTimer = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        console.log("No response for 10 seconds, closing socket.");
        cleanupAndResolve();
      }, 10000);
    };

    socket.on("open", () => {
      console.log("WebSocket connection opened for slide outline generation");
      socket.send(
        JSON.stringify({
          auth_token: agent.authorization,
          presentation_id,
          slide_order,
          raw_context: data.raw_context,
          presentation_instructions: data.presentation_instructions,
          slide_range,
          presentation_questions: data.presentation_questions,
        })
      );
      console.log("Sent request for slide outline generation");
      startInactivityTimer();
    });

    socket.on("message", (res: string) => {
      try {
        const data = JSON.parse(res);
        const currentOrder = outlines.length;
        outlines.push({ ...data, order: currentOrder });
        console.log(`Received outline ${currentOrder + 1} of expected ${maxSlides}`);

        if (outlines.length >= maxSlides) {
          console.log(`Received all ${maxSlides} slide outlines, resolving`);
          cleanupAndResolve();
        } else {
          startInactivityTimer();
        }
      } catch (err) {
        console.error("Failed to parse message for slide outline");
      }
    });

    socket.on("error", (err) => {
      console.error("WebSocket error during slide outline generation");
      clearTimeout(timeout);
      reject(err);
    });

    socket.on("close", () => {
      console.log("WebSocket closed for GenerateSlidesOutline");
      cleanupAndResolve();
      clearTimeout(timeout);
    });
  });
};

type Base64File = {
  name: string;
  dataUrl: string; // example: "data:image/png;base64,..."
};

export const dataUrlToBufferFile = ({ name, dataUrl }: Base64File) => {
  console.log(`Converting data URL to buffer file: ${name}`);
  try {
    const matches = dataUrl.match(/^data:(.+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      console.error("Invalid base64 image format");
      throw new Error("Invalid base64 image format");
    }

    const mimeType = matches[1];
    const base64Data = matches[2];
    const buffer = Buffer.from(base64Data, "base64");
    console.log(`Successfully converted data URL to buffer with mime type: ${mimeType}`);

    return {
      buffer,
      filename: name,
      mimeType,
    };
  } catch (error) {
    console.error("Failed to convert data URL to buffer");
    throw error;
  }
};


const UploadImagesFromURLs = async ({
  imageUrls,
  presentation_id,
}: {
  imageUrls: string[];
  presentation_id: string;
}) => {
  console.log(`Uploading ${imageUrls.length} images for presentation ID: ${presentation_id}`);
  const formData = new FormData();

  for (const [index, imageUrl] of imageUrls.entries()) {
    try {
      console.log(`Downloading image ${index + 1}/${imageUrls.length}`);
      const response = await axios.get(imageUrl, {
        responseType: "arraybuffer",
      });

      const buffer = Buffer.from(response.data);
      const contentType = response.headers["content-type"] || "application/octet-stream";
      const extension = mime.extension(contentType) || "jpg";
      const filename = `downloaded-${Date.now()}-${Math.random().toString(36).substring(2)}.${extension}`;

      console.log(`Adding image to form data: ${filename}`);
      formData.append("files", buffer, {
        filename,
        contentType,
      });
    } catch (err) {
      console.error(`Failed to download image ${index + 1}/${imageUrls.length}`);
    }
  }

  formData.append("upload_input", JSON.stringify({ presentation_id }));
  
  try {
    console.log("Uploading images to server");
    const response = await agent.Post<{ images: IImage[] }>(
      "/upload-images-for-slide-generation",
      formData as any,
      {
        headers: {
          ...formData.getHeaders(),
        },
      }
    );
    console.log(`Successfully uploaded ${response.data.images.length} images`);
    return response.data.images;
  } catch (error) {
    console.error("Failed to upload images");
    throw error;
  }
};

const CalibrateTone = async (data: {
  presentation_id: string,
  original_text: string,
  tone_type: "CUSTOM" | "DEFAULT" | "PROFESIONAL" | "CASUAL" | "PERSUASIVE" | "INSPIRATIONAL" | "EDUCATIONAL" | "NARRATIVE" | "AUTHORITATIVE" | "TECHNICAL" | "EMPATHETIC" | "CUSTOM_TONE",
  tone_instructions: string | null
}) => {
  console.log(`Calibrating tone for presentation ID: ${data.presentation_id}, tone type: ${data.tone_type}`);
  try {
    const response = await agent.Post<string>("/calibrate-tone", {
      ...data
    });
    console.log("Successfully calibrated tone");
    return {
      sample_text: response.data
    };
  } catch (error) {
    console.error("Failed to calibrate tone");
    throw error;
  }
};

const CalibrateVerbosity = async (data: {
  presentation_id: string,
  original_text: string,
  verbosity_level: 0 | 1 | 2 | 3 | 4 | 5,
  previous_verbosity_level: 0 | 1 | 2 | 3 | 4 | 5,
  tone_type: "CUSTOM" | "DEFAULT" | "PROFESIONAL" | "CASUAL" | "PERSUASIVE" | "INSPIRATIONAL" | "EDUCATIONAL" | "NARRATIVE" | "AUTHORITATIVE" | "TECHNICAL" | "EMPATHETIC" | "CUSTOM_TONE",
  tone_instructions: string | null
}) => {
  console.log(`Calibrating verbosity for presentation ID: ${data.presentation_id}, level: ${data.verbosity_level}`);
  try {
    const response = await agent.Post<string>("/calibrate-verbosity", {
      ...data
    });
    console.log("Successfully calibrated verbosity");
    return {
      sample_text: response.data
    };
  } catch (error) {
    console.error("Failed to calibrate verbosity");
    throw error;
  }
};

const CreateSlides = (data: {
  presentation_id: string,
  presentation_instructions: string,
  raw_context: string,
  slide_id: string,
  slide_outlines: IOutline[],
  starting_slide_order: number,
  update_tone_verbosity_calibration_status: boolean
}) => {
  console.dir(data, {
    depth: Number.POSITIVE_INFINITY
  });
  console.log(`Creating slides for presentation ID: ${data.presentation_id}, slide ID: ${data.slide_id}`);
  console.log(`Working with ${data.slide_outlines.length} slide outlines`);
  
  return new Promise<{
    presentation: IPresentation | null,
    slide: ISlide | null,
    variants: IVariant[]
  }>((resolve, reject) => {
    const socket = wsAgent.CreateSocket({
      path: `wss://alai-standalone-backend.getalai.com/ws/create-slides-from-outlines`
    });

    let timeout: NodeJS.Timeout;
    let presentation: IPresentation | null = null;
    let slide: ISlide | null = null;
    let variants: IVariant[] = [];

    const cleanupAndResolve = () => {
      clearTimeout(timeout);
      socket.close();
      console.log(`Finalizing slide creation with ${variants.length} variants`);
      resolve({
        presentation,
        slide,
        variants
      });
    };

    const startInactivityTimer = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        console.log("No response for 100 seconds, closing socket.");
        cleanupAndResolve();
      }, 100000);
    };

    socket.on("open", () => {
      console.log("WebSocket connection opened for slide creation");
      const message = JSON.stringify({
        auth_token: agent.authorization,
        presentation_id: data.presentation_id,
        presentation_instructions: data.presentation_instructions,
        raw_context: data.raw_context,
        slide_id: data.slide_id,
        slide_outlines: data.slide_outlines,
        starting_slide_order: 0,
        update_tone_verbosity_calibration_status: true
      });

      socket.send(message);
      console.log("Sent request for slide creation");
      startInactivityTimer();
    });

    socket.on("message", (res: string) => {
      try {
        const data = JSON.parse(res);

        if (!presentation) {
          console.log("Received presentation data");
          presentation = data;
        } else if (!slide) {
          console.log("Received slide data");
          slide = data;
        } else {
          console.log(`Received variant ${variants.length + 1} of 4`);
          variants.push(data);
        }

        if (variants.length >= 4) {
          console.log("Received all 4 variants of the slide, resolving");
          cleanupAndResolve();
        } else {
          startInactivityTimer();
        }
      } catch (err) {
        console.error("Failed to parse message for slide creation");
      }
    });

    socket.on("error", (err) => {
      console.error("WebSocket error during slide creation");
      clearTimeout(timeout);
      reject(err);
    });

    socket.on("close", () => {
      console.log("WebSocket closed for CreateSlides");
      // cleanupAndResolve();
      clearTimeout(timeout);
    });
  });
};

const SetActiveVariant = async ({
  slide_id,
  variant_id
}: {
  slide_id: string,
  variant_id: string
}) => {
  console.log(`Setting active variant: ${variant_id} for slide ID: ${slide_id}`);
  try {
    const response = await agent.Post<{
      success: boolean,
      slide_id: string,
      active_variant_id: string
    }>("/set-active-variant", {
      slide_id,
      variant_id
    });
    if (response.data.success) {
      console.log("Successfully set active variant");
    } else {
      console.warn("Failed to set active variant");
    }
    return response.data;
  } catch (error) {
    console.error("Error setting active variant");
    throw error;
  }
}

const UpdateSlideEntity = async (data: ISlide) => {
  console.log(`Updating slide entity with ID: ${data.id}`);
  try {
    const response = await agent.Post<ISlide>("/update-slide-entity", {
      ...data
    });
    console.log("Successfully updated slide entity");
    return response.data;
  } catch (error) {
    console.error("Failed to update slide entity");
    throw error;
  }
};

const SetSlideStatus = async (data: {
  slide_id: string,
  slide_status: "DEFAULT" | "VARIANT_GENERATION_SELECTION" | string
}) => {
  console.log(`Setting status for slide ID: ${data.slide_id} to: ${data.slide_status}`);
  try {
    const response = await agent.Post<{
      slide_id: string,
      slide_status: "DEFAULT" | "VARIANT_GENERATION_SELECTION" | string
    }>("/set-slide-status", {
      ...data
    });
    console.log("Successfully set slide status");
    return response.data;
  } catch (error) {
    console.error("Failed to set slide status");
    throw error;
  }
};

const PickSlideVariant = async (data: {
  slide_id: string,
  variant_id: string
}) => {
  console.log(`Picking variant: ${data.variant_id} for slide ID: ${data.slide_id}`);
  try {
    const response = await agent.Post<{
      slide_id: string,
      variant_id: string
    }>("/pick-slide-variant", {
      ...data
    });
    console.log("Successfully picked slide variant");
    return response.data;
  } catch (error) {
    console.error("Failed to pick slide variant");
    throw error;
  }
};

const CreateAndStreamSlides = async (data: {
  presentation_id: string,
  slide_id: string,
  slide_title: string,
  slide_specific_context: string
  images_on_slide: IImage[] | null,
  additional_instructions: string,
  layout_type: "AI_GENERATED_LAYOUT",
  update_tone_verbosity_calibration_status: boolean,
}) => {
  console.log(`Creating and streaming slides for presentation ID: ${data.presentation_id}, slide ID: ${data.slide_id}`);
  console.log(`Slide title: "${data.slide_title}", layout type: ${data.layout_type}`);
  
  return new Promise<{
    slide: ISlide | null,
    variants: IVariant[]
  }>((resolve, reject) => {
    const socket = wsAgent.CreateSocket({
      path: `wss://alai-standalone-backend.getalai.com/ws/create-and-stream-slide-variants`
    });

    let timeout: NodeJS.Timeout;
    let slide: ISlide | null = null;
    let variants: IVariant[] = [];

    const cleanupAndResolve = () => {
      clearTimeout(timeout);
      socket.close();
      console.log(`Finalizing with ${variants.length} variants`);
      resolve({
        slide,
        variants
      });
    };

    const startInactivityTimer = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        console.log("No response for 100 seconds, closing socket.");
        cleanupAndResolve();
      }, 100000);
    };

    socket.on("open", () => {
      console.log("WebSocket connection opened for streaming slides");
      socket.send(
        JSON.stringify({
          auth_token: agent.authorization,
          ...data
        })
      );
      console.log("Sent request for creating and streaming slides");
      startInactivityTimer();
    });

    socket.on("message", (res: string) => {
      try {
        const data = JSON.parse(res);

        if (!slide) {
          console.log("Received slide data");
          slide = data;
        } else {
          console.log(`Received variant ${variants.length + 1} of 4`);
          variants.push(data);
        }

        if (variants.length >= 4) {
          console.log("Received all 4 variants, resolving");
          cleanupAndResolve();
        } else {
          startInactivityTimer();
        }
      } catch (err) {
        console.error("Failed to parse message for streaming slides");
      }
    });

    socket.on("error", (err) => {
      console.error("WebSocket error during streaming slides");
      clearTimeout(timeout);
      reject(err);
    });

    socket.on("close", () => {
      console.log("WebSocket closed for CreateAndStreamSlides");
      cleanupAndResolve();
      clearTimeout(timeout);
    });
  });
};

const MakePresentationShareable = async (data: {
  presentation_id: string
}) => {
  console.log(`Making presentation shareable with ID: ${data.presentation_id}`);
  try {
    const response = await agent.Post<string>("/upsert-presentation-share", {
      presentation_id: data.presentation_id
    });
    console.log("Successfully created shareable link");
    return {
      link: `https://app.getalai.com/view/${response.data}`
    };
  } catch (error) {
    console.error("Failed to make presentation shareable");
    throw error;
  }
};

export const alai = {
  access_token: null,
  Login,
  GetThemes,
  CreateNewPresentation,
  UpdatePresentationTitle,
  UpdatePresentationTheme,
  GetPresentationQuestions,
  GenerateSlidesOutline,
  UploadImagesFromURLs,
  CalibrateTone,
  CalibrateVerbosity,
  CreateSlides,
  SetActiveVariant,
  UpdateSlideEntity,
  SetSlideStatus,
  PickSlideVariant,
  CreateAndStreamSlides,
  MakePresentationShareable
};