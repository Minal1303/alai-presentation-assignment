export const GeminiPrompts = {
    GenerateSlides: (markdown: string) => {
        return `
                  Using the markdown attached, I want to create a 4 page slide. For that I need 4 objects with the following fields, each corresponding to a new slide:
      1. Slide Context
      2. Slide Instructions
      3. Presentation Context
      4. Slide Title
    
      The response should also be a JSON.
    
      Markdown Content:
            ${markdown}
      `
    },
    GeneratePresentationMeta: (markdown: string) => {
        return `
          Using the attached markdown as the content for a presentation, generate the following JSON structure:
        1. Presentation Title
        2. Raw Context
        3. Presentation Instructions
        4. Goal of Presentation
        5. Audience and Location of Presentation
        6. Audience Familiarity
        7. Sample Text
        8. Tone Type
        9. Tone Instructions
      
        Note that the Raw Context must be strictly under 750 words.
          Markdown Content:
          ${markdown}
        `
    },

    GenerateImagesFromUrls: (html: string) => {
        return `
          Using the attached HTML, extract all the image link from it and generate proper name for them as well. Only keep those image which sounds like they are relevant to the slide. Don't keep images that are of reactions, icons and anything that falls in this category.
        1. Image URL
        2. Image Name
      
          HTML Content:
          ${html}
          `
    },
    GenerateSpeech: (data: string) => {
      return `
      The following JSON data shows what the slide is actually about. It let's you know the title of the slide, any instructions that was used when creating the slide and other information that the slide used when it was being created.
      I want you to create a short strictly 100 words speech about the slide.
      ${data}
      `
    }

};