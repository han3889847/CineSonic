# CineSonic

**A Large-Scale Hierarchically Aligned Dataset and User-Driven Benchmark for Cinematic Audio-Video Generation**

[Project page](https://han3889847.github.io/CineSonic/) · [Watch the video demo](https://han3889847.github.io/CineSonic/#featured-video) · [Extended paper (PDF)](CineSonic.pdf) · [Download the code archive](CineSonic-code.zip)

CineSonic links speech, characters, actions, and sound across shots. The dataset contains 12M base clips, an 800K high-quality subset, and a 20K human-verified subset. S²-AVBind connects each utterance to a persistent character identity or an off-screen label. CineSonic-Bench evaluates generation on 330 production requests covering nine task categories and 30 scenarios.

## Dataset release

We are packaging approximately 6.72 million clips for public release, about 56% of the 12 million base clips. We plan to finish packaging and publish the entire redistributable subset before March 2027.

![CineSonic dataset construction pipeline](construction.webp)

## Code

The ZIP includes the dataset preprocessing and annotation scripts, CineSonic model training and inference code, and the 330 benchmark prompts in JSON format. Paths to images in the benchmark JSON refer to external inputs. Model weights, dataset clips, and benchmark reference images are separate from this archive.

## Data Access

CineSonic is released in stages. The code and the 330 CineSonic-Bench prompts are available now in this repository. The video clips, annotations, model weights, and benchmark reference images will be released on Hugging Face before March 2027. The Hugging Face pages are being prepared and will be linked here shortly.

### Video clips and annotations

Access to the CineSonic video clips and their annotations is granted on request, for non-commercial research only. To apply, request access on the Hugging Face dataset page, provide your name, affiliation, institutional e-mail address, and intended use, and accept the CineSonic Research-Only Data Use Agreement. Every request is reviewed manually.

By accepting the agreement, you agree to:

- use the data for non-commercial research purposes only;
- not redistribute, sublicense, sell, or publicly share the video clips;
- not use the data to identify, profile, or impersonate any person who appears in it;
- delete the data on request, for example when a rights holder asks for removal;
- cite the CineSonic paper in any publication that uses the data.

### Copyright and removal requests

The video clips come from third-party films, series, and other footage. Copyright remains with the original rights holders, and only the legally redistributable portion of the corpus is released. Rights holders who wish to have content removed can contact us at <715129324@qq.com>.

### Licenses

| Component | License |
|---|---|
| Code | Apache-2.0 |
| Annotations and benchmark prompts | CC BY-NC 4.0 |
| Video clips | CineSonic Research-Only Data Use Agreement |
| Model weights | Apache-2.0 |
