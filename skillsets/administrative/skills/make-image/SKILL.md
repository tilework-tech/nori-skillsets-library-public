---
name: make-image
description: Use this skill to create images or visual media.
---

<required>
CRITICAL: Add the following steps to your task tracker: TaskCreate (claude), update_plan (codex), etc.

- Announce "I am using the make-image skill.".
- Ask the user for a resolution and an aspect ratio if they did not provide one.
- Ask the user if they want to experiment with multiple different variations or themes. If so, read the `{{skills_dir}}/building-ui-ux/SKILL.md` file.
- Create a basic html/js/css web page that represents the image or image variants.
<system-reminder> The web page will be screenshotted, so it must render within a single page and should not contain any animations or movement. </system-reminder>
- Verify alignment.
  - Draw red lines on the image where text or image elements ought to be horizontally aligned.
  - Draw red lines on the image where text or image elements ought to be vertically aligned.
  - Use playwright to take a screenshot of the image. Save it in /tmp and view it. Evaluate whether the alignment is correct and adjust if necessary.
- Open the webpage in the user's browser and get feedback.
- Use playwright to take a screenshot of exactly the relevant content. Save it with a name based on the content prompt.
</required>

# Visual guidelines.

- Text on the same row should often be aligned so that the center of letters like 'e' or 'o' are on the same line. Letters like 'g' or 't' are generally not where the 'weight' of alignment should be.

- When images and text are rendered on the same line, e.g. logos, the image should be the same vertical height as the text.
