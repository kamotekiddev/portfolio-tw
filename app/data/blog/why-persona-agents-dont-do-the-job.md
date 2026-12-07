---json
{
  "title": "Why Persona Agents Don't Do the Job",
  "slug": "why-persona-agents-dont-do-the-job",
  "summary": "Naming an agent and giving it a personality changes how it talks. The name does not do the job. The useful part is the assignment, the boundary, and the check.",
  "publishedAt": "2026-12-02",
  "status": "published",
  "topics": ["AI-Assisted Development", "Agents", "Workflow"]
}
---

Giving an agent a name and a personality is an easy way to feel like you have designed a system. You get a tech lead, a reviewer, a designer, a skeptic. They have temperaments. They disagree in the transcript. It looks like a team.

The costume is bullshit. It changes how the model talks. It does not do the job.

## What I mean by a persona agent

A persona agent is an agent whose specialization is a character. Most of the prompt is identity: a name, a title, years of experience, a mood, sometimes a biography. "You are a skeptical staff engineer who has seen too many rewrites and hates clever code."

I am not talking about a product that is supposed to sound like someone. A brand voice, a reading level, a character in a game: in those cases the persona is the thing you are building, and you can test whether the voice holds. This post is about using a persona as a way to get better engineering work out of a model.

A job looks different, even with a name attached:

```text
Read the diff and the spec.
Do not edit files.
List disagreements between them.
```

The name can stay on the label. The behavior comes from the assignment.

## The title does not install the skill

Telling a model it is an expert is a popular prompt. The evidence that this makes it better at objective work is weak.

Zheng, Pei, and colleagues added 162 personas to system prompts, across four families of open models, and scored them on 2,410 factual questions from MMLU. Against a control with no persona, adding one did not improve accuracy. Most personas made no significant difference. Some made the model worse. They also tried to pick the best persona for each question automatically. That search did about as well as choosing at random. [Zheng et al., arXiv](https://arxiv.org/abs/2311.10054).

That study measures multiple-choice facts on open models. It is not a test of a coding agent with tools, and a persona can still change an open-ended review. What it undercuts is the casual claim that "you are a principal engineer" is why the answer got better. In the same paper, prompts framed around the audience beat prompts framed around who the speaker is, and the margin was small. I would not build a workflow on that margin. I would still rather say who the reader is.

A later study looked at expert personas on purpose. Luz de Araujo, Röttger, Hovy, and Roth asked three questions: does the expert role help, do irrelevant details in the persona stay irrelevant, and does the model follow the attributes you gave it. Expert roles usually helped or made no clear difference, and sometimes they hurt. Irrelevant details were harsher. A name or a favorite color, neither of which should matter to a math problem, could drop performance by almost 30 percentage points. The prompting fixes they tried improved robustness on the largest models and often failed on smaller ones. [Luz de Araujo et al., EMNLP 2025](https://doi.org/10.18653/v1/2025.emnlp-main.1364).

The extra detail is not free. Character is more surface for the model to latch onto, including the parts added as decoration.

## What the persona actually buys

It buys a voice. A "senior engineer" persona writes in terms of tradeoffs and caveats. A "QA" persona writes comments that look like bug reports. The voice is convincing because it matches the stereotype of the job.

When a person is the reader and the point is tone, that voice is the requirement. When the point is whether a change is correct, the voice gets in the way. A meticulous-sounding review can miss the bug and still read as thorough. I find a short checklist I wrote easier to trust than a paragraph that merely sounds trustworthy. The paragraph asks me to feel convinced. The checklist asks me to look.

## A meeting of personas is still one model

A crew makes the theater bigger, because now there is a cast.

Each member gets a personality. They critique each other. The transcript looks like a design review. Unless you gave them different tools, a separate context, or a procedure that forces a check, it is the same kind of model sampled with different adjectives. A disagreement between "security" and "product" feels like a decision. It is two drafts. You still have to pick, and you have more text to read before you can.

A second pass can be worth running if it has to answer a specific objection: does this match the spec, does this test fail, does this handler own this data. Giving that pass a hobby and a hometown does none of that work. It adds tokens, latency, and another voice you have to reconcile.

## Names are fine. The job is the point.

The agent rules in this portfolio name a tech lead and specialists for backend, frontend, verification, and review. The names are fine. They are short labels for an assignment: who owns which files, who must leave another agent's edits alone, who reviews and does not implement.

If I keep the names and delete the assignments, what remains is a cast. If I keep the assignments and delete the names, the work still has an owner, a boundary, and a check.

Skills split the same way. A skill I trust is a short procedure: when it applies, what it reads, what it returns, what it must not do. A skill that opens with a personality and never arrives at a procedure is a mood with a filename.

## Where a persona still belongs

I still want one in three places.

- **The words are the product.** A support reply, a lesson, a character. Then the persona is a requirement, and the test is whether it stays in character and stays inside the claims you are willing to make.
- **The reader is specific.** "Explain this to someone who has not opened the repository" is an audience. That is a writing constraint, and it works better than a biography of the speaker.
- **The goal is the character.** Fiction, a game, a simulation of a person. Judging that by benchmark accuracy misses the point. Judging a coding agent by how in character the review sounds misses the other point.

## What I want in the prompt instead

I want the tokens spent on the job.

- The input: which files, which spec, which diff.
- The boundary: what the agent may change, and what it leaves alone.
- The check: a test, a list of questions, a command whose output I can read.
- The handoff: what the next step needs, in a form I can verify without re-reading the personality.

A persona can sit on top of that when I want a voice. It cannot stand in for the job. The model does not gain twenty years of experience because the prompt says it has them. It gains a way to sound like someone who might have them.
