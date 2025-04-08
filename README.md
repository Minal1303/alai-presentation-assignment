# Add your own env variables (Or atleast add Elevenlabs's API Key, as I've exhausted my quota)
```bash
LOGIN_EMAIL="your_email"
LOGIN_PASSWORD="your_password"
FIRECRAWL_API_KEY="your_firecrawl_api_key"
GOOGLE_GENAI_API_KEY="your_google_genai_api_key"
ELEVEN_VOICE_ID="JBFqnCBsd6RMkjVDRZzb"
ELEVEN_API_KEY="__you__API__key__"
```

# Install Dependencies
```bash
bun i
```

# Run the script
```bash
bun generate
```
---

# !!!!IMPORTANT: The NPM Package to interact with ALAIs APIs made by me
https://www.npmjs.com/package/@getalai/client

# The same source code using that client
https://github.com/Minal1303/be-alai-presentation-and-video-generator/tree/with-client

---
# IMPORTANT
1. Currently, this script fails for certain URLs.
2. I'd encourage you to put `https://dev.to/copilotkit/automate-90-of-your-work-with-ai-agents-real-examples-code-inside-46ke` when it asks for the URL.
3. I'm working on the fix.


# Workflow Diagram
![Workflow](./assets/Workflow.png)

## For the APIs Documentation for the used flow refer to following file, in the root itself
`ALAI Presentation Creation Steps Via Networks Tab.md`


## For overall APIs Documentation refer to following link
https://documenter.getpostman.com/view/27359911/2sB2cUBNkd

## Points to consider
1. Consider implementing Cookie based authentication for the APIs.
2. Currently, anyone can create an account using temporary emails. Fix this, otherwise operational costs will increase substantially.
3. Consider implementing a rate limiter for the APIs.
4. Implement stronger Auth handling middlewares.
5. Some request are failing because of the timeout I guess.
6. Instead of creating 4 variants upfront, have an icon of dice, which upon clicking will regenerate the variant.
7. And so on, let's discuss it on a call 😁

## Response Slides
![Slide 1](./assets/Slide1.png)
![Slide 2](./assets/Slide2.png)
![Slide 3](./assets/Slide3.png)
![Slide 4](./assets/Slide4.png)
![Slide 5](./assets/Slide5.png)
