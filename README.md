# CineSonic

**A Large-Scale Hierarchically Aligned Dataset and User-Driven Benchmark for Cinematic Audio-Video Generation**

[Project page](https://han3889847.github.io/CineSonic/) · [Extended paper (PDF)](CineSonic.pdf) · [Download the code archive](CineSonic-code.zip)

CineSonic links speech, characters, actions, and sound across shots. The dataset contains 12M base clips, an 800K high-quality subset, and a 20K human-verified subset. S²-AVBind connects each utterance to a persistent character identity or an off-screen label. CineSonic-Bench evaluates generation on 330 production requests covering nine task categories and 30 scenarios.

## Dataset release

We are packaging approximately 6.72 million clips for public release, about 56% of the 12 million base clips. We plan to finish packaging and publish the entire redistributable subset before March 2027.

![CineSonic dataset construction pipeline](construction.webp)

## Code

The ZIP includes the dataset preprocessing and annotation scripts, CineSonic model training and inference code, and the 330 benchmark prompts in JSON format. Paths to images in the benchmark JSON refer to external inputs. Model weights, dataset clips, and benchmark reference images are separate from this archive.
