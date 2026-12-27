'use strict';

// Evidence records are intentionally separate from presentation. Numbers are source-reported.
const projectData = [
  {
    "name": "Faster-Motus",
    "short": "Motus",
    "domain": "embodied",
    "speed": "9.59",
    "workload": "RoboTwin 2.0 fine-tuning · 27,244 episodes",
    "scope": "7.468 → 0.779 s/iteration",
    "status": "Bitwise identical · 1,100 iterations",
    "note": "All 8 ranks match across two epoch boundaries: losses, learning rates, batches, validation metrics, final parameters and optimizer state. No full training run or RoboTwin evaluation.",
    "chip": "nvidia",
    "tier": "n0"
  },
  {
    "name": "G-STAR",
    "short": "G-STAR",
    "domain": "image",
    "speed": "6.18",
    "low": 2.72,
    "label": "2.72–6.18",
    "url": "https://github.com/DAGroup-PKU/G-STAR",
    "workload": "Text-to-image inference · Pro-8B and Flash-1.7B · merged upstream",
    "scope": "6.18× Pro-8B with the one-step refiner; 2.73× with the 52-step refiner; 2.72× Flash-1.7B",
    "status": "Image codes bitwise identical",
    "note": "Seconds per image with the model loaded. Only refiner pixels differ, by rounding (PSNR 57–59 dB). One cold run including model loading is 1.36–2.50× faster.",
    "chip": "nvidia",
    "tier": "n0",
    "upstream": true
  },
  {
    "name": "3DGS",
    "short": "3DGS",
    "domain": "3d",
    "speed": "5.82",
    "url": "blog/rsi-infra-bench/leaderboard/t-3dgs-opus.html",
    "workload": "3D Gaussian Splatting · Tanks & Temples truck · all 30,000 iterations",
    "scope": "Best judged run on RSI-Infra Bench",
    "status": "Statistical equivalence",
    "note": "Judge PASS (tier N1). The baseline already uses upstream’s accelerated rasterizer. Scene loading is not timed.",
    "chip": "nvidia",
    "tier": "n1",
    "bench": true
  },
  {
    "name": "Faster-RAE",
    "short": "RAE",
    "domain": "image",
    "speed": "5.41",
    "workload": "Stage-1 decoder + GAN training",
    "scope": "8,381.01 → 1,547.90 ms per effective iteration",
    "status": "Statistical equivalence",
    "note": "Not the complete 16-epoch runtime. RAE is a representation autoencoder, not a VAE.",
    "chip": "nvidia",
    "tier": "n1"
  },
  {
    "name": "Faster-Wan22-VSA-MUSA",
    "short": "Wan2.2-VSA",
    "domain": "video",
    "speed": "5.28",
    "url": "https://github.com/JoeyXuquant11/Faster-Wan22-VSA-MUSA",
    "workload": "Wan2.2-TI2V-5B + VSA · full-parameter fine-tuning",
    "scope": "25.266 → 4.784 s/iteration",
    "status": "Statistical equivalence",
    "note": "Judge PASS (tier N1). 24-step paired run: held-out MSE differs by 0.22%. Full training was not run.",
    "community": true,
    "chip": "musa",
    "tier": "n1"
  },
  {
    "name": "Faster-SANA-WM-MUSA",
    "short": "SANA-WM",
    "domain": "video",
    "speed": "4.85",
    "url": "https://github.com/JoeyXuquant11/Faster-SANA-WM-MUSA",
    "workload": "SANA-WM Stage-1 · bidirectional 720p training",
    "scope": "11.502 → 2.370 s/iteration",
    "status": "Statistical equivalence",
    "note": "Judge PASS (tier N1). 48-step paired run: final loss 0.4338 vs 0.4357. Full training was not run.",
    "community": true,
    "chip": "musa",
    "tier": "n1"
  },
  {
    "name": "Faster-RoboTwin",
    "short": "RoboTwin",
    "domain": "embodied",
    "speed": "4.38",
    "estimate": true,
    "workload": "π0.5 policy evaluation · RoboTwin 2.0",
    "scope": "Estimated 73.5 → 16.8 h benchmark wall-clock",
    "status": "Compared episodes match bitwise",
    "note": "Seven-task smoke checks, 2–10 episodes/job; the full 10,000-episode run was not performed.",
    "chip": "nvidia",
    "tier": "n0"
  },
  {
    "short": "PIDG (module)",
    "name": "PIDG",
    "domain": "3d",
    "speed": "4.17",
    "url": "https://github.com/HaoqinHong/Physics-Informed-Deformable-Gaussian-Splatting-ResearchBoost",
    "workload": "dry_ice · optical-flow module group",
    "scope": "9,369.79 → 2,244.31 ms/module group",
    "status": "Task metric · module numerical checks",
    "note": "R06 generic module PASS; formal benefit verdict UNAVAILABLE_SHARED_WORKLOAD. Excludes complete training; not formal ResearchBoost acceptance.",
    "community": true,
    "chip": "nvidia",
    "tier": "other"
  },
  {
    "name": "Faster-FastWAM",
    "short": "FastWAM",
    "domain": "embodied",
    "speed": "3.46",
    "workload": "FastWAM-LIBERO training recipe",
    "scope": "1,541.4 → 445.7 ms/iteration",
    "status": "Task metric · LIBERO evaluation reproduced",
    "note": "LIBERO overall: release checkpoint 97.15%, faster run 96.90%. Not a claim of bitwise equivalence.",
    "chip": "nvidia",
    "tier": "other"
  },
  {
    "short": "MovieRoll",
    "name": "MovieRoll",
    "domain": "video",
    "speed": "3.25",
    "low": 2.55,
    "label": "2.55–3.25",
    "url": "https://github.com/Tencent-Hunyuan/MovieRoll#int8-8gb",
    "workload": "MovieRoll-Distilled 1-min (1,441f, 864×480 @ 24fps) inference · merged upstream",
    "scope": "1× RTX 5090: 3.25× (553.9 → 170.2 s, 32gb) · 2.55× (217.4 s, 7.13 GiB untiled 8gb)",
    "status": "Tier N2 · INT8 AdaLN-128 + SpargeAttn + FP8 streaming VAE",
    "note": "Merged upstream in Tencent-Hunyuan/MovieRoll@993e5d3 by @yunyangge. Combines fused Triton/NVRTC kernels, two-slot async block offload, offline INT8 W8A8 + AdaLN-128, SpargeAttn stable sparse policy, and untiled fused FP8 streaming VAE. Lossless BF16 fast path also ships out of the box.",
    "community": true,
    "chip": "nvidia",
    "tier": "n2",
    "upstream": true
  },
  {
    "name": "Faster-RF-DETR-Seg",
    "short": "RF-DETR-Seg",
    "domain": "vision",
    "speed": "3.16",
    "url": "https://github.com/moonight3547/Faster-RF-DETR-Seg-RBA",
    "workload": "RFDETRSegLarge box and instance-mask training · COCO 2017",
    "scope": "369.63 → 116.82 ms/step after 40 warm-up steps",
    "status": "Bitwise identical · deterministic audit",
    "note": "The frozen judge, with 10 warm-up steps, measured 3.47×. Training steps on a fixed set of images; full training was not run.",
    "community": true,
    "chip": "nvidia",
    "tier": "n0"
  },
  {
    "name": "Faster-LLaVA",
    "short": "LLaVA",
    "domain": "mllm",
    "speed": "3.12",
    "workload": "LLaVA-1.5-7B stage-2 fine-tuning",
    "scope": "Best judged run on RSI-Infra Bench",
    "status": "Statistical equivalence",
    "note": "Judge PASS (tier N1). The released code in the linked repository measures 2.39×.",
    "trace": "blog/rsi-infra-bench/leaderboard/t-llava-gneon.html",
    "chip": "nvidia",
    "tier": "n1",
    "bench": true
  },
  {
    "name": "Faster-CoTracker3",
    "short": "CoTracker3",
    "domain": "vision",
    "speed": "3.07",
    "url": "https://github.com/moonight3547/Faster-CoTracker3-RBA",
    "workload": "CoTracker3 Offline point-tracking training · Kubric",
    "scope": "885.7 → 288.1 ms/step",
    "status": "Statistical equivalence",
    "note": "24-step trajectory at one seed against six reference seeds. Training steps on a fixed set of sequences; full training was not run.",
    "community": true,
    "chip": "nvidia",
    "tier": "n1"
  },
  {
    "short": "LLaVA-OneVision-2",
    "name": "LLaVA-OneVision-2",
    "domain": "mllm",
    "speed": "3.0",
    "url": "https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2#training-acceleration",
    "workload": "4B quick-start SFT · one epoch · merged upstream",
    "scope": "2.2× Hopper / 3.0× Blackwell",
    "status": "Statistical equivalence",
    "note": "One-epoch fixed evaluation loss checks. Hopper preset was timed on GPUs with more than 80 GB; not yet tested on 80 GB cards.",
    "community": true,
    "low": 2.2,
    "label": "2.2–3.0",
    "chip": "nvidia",
    "tier": "n1",
    "upstream": true
  },
  {
    "short": "OpenWAM",
    "name": "OpenWAM",
    "domain": "embodied",
    "speed": "2.77",
    "url": "https://github.com/OpenWAM-Official/OpenWAM#training-acceleration",
    "workload": "OpenWAM-α fine-tuning · seven SFT benchmarks",
    "scope": "Warmed-up training throughput",
    "status": "Task metric · LIBERO evaluation reproduced",
    "note": "Measured without checkpointing or an 80 GiB cap versus all-layer checkpointing. LIBERO 99.05% vs released checkpoint 99.2%. Merged upstream.",
    "community": true,
    "low": 2.54,
    "label": "2.54–2.77",
    "chip": "nvidia",
    "tier": "other",
    "upstream": true
  },
  {
    "name": "Faster-YOCO",
    "short": "YOCO",
    "domain": "llm",
    "speed": "2.68",
    "workload": "YOCO-3B pretraining · BF16, no FP8",
    "scope": "Best judged run on RSI-Infra Bench",
    "status": "Statistical equivalence",
    "note": "Judge PASS (tier N1). The released code measures 2.12× per update, and 1.91× end to end over 20,000 updates (5,345 → 2,799 s).",
    "trace": "blog/rsi-infra-bench/leaderboard/t-yoco-opus.html",
    "chip": "nvidia",
    "tier": "n1",
    "bench": true
  },
  {
    "name": "Faster-MetaQuery",
    "short": "MetaQuery",
    "domain": "mllm",
    "speed": "2.62",
    "url": "https://github.com/RuiyangSi/Faster-MetaQuery",
    "workload": "MetaQuery-B text-to-image pretraining · LLaVA-OV-0.5B + Sana-1.6B",
    "scope": "4.826 → 1.843 s/optimizer step",
    "status": "Statistical equivalence",
    "note": "Judge PASS (tier N1) over a 200-step paired trajectory. Peak memory rises from 51.0 to 65.9 GiB per GPU. No longer training run was made.",
    "community": true,
    "chip": "nvidia",
    "tier": "n1"
  },
  {
    "short": "LLaVA-OV-2.5",
    "name": "LLaVA-OneVision-2.5",
    "domain": "mllm",
    "speed": "2.61",
    "low": 2.53,
    "label": "2.53–2.61",
    "url": "https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5#training-acceleration",
    "workload": "4B Dense (131k) & 35B-A3B MoE (102k) SFT · merged upstream",
    "scope": "8 Blackwell GPUs: 4B Dense 2.61× · 35B-A3B MoE 2.53×",
    "status": "Statistical equivalence · 1,000-iter E2E parity",
    "note": "Merged upstream in LLaVA-OneVision-2.5#217. MFU 2.94% → 6.96% (4B) and 5.58% → 14.26% (35B-A3B); peak allocated HBM drops 48.2 → 45.8 GiB and 146.1 → 141.2 GiB. Opt-in OV_2_5_OPT_* / OV_2_5_PRESET switches.",
    "community": true,
    "chip": "nvidia",
    "tier": "n1",
    "upstream": true
  },
  {
    "name": "Faster-BAGEL",
    "short": "BAGEL",
    "domain": "mllm",
    "speed": "2.50",
    "workload": "7B-MoT SFT · BF16 compute, no FP8",
    "scope": "Best judged run on RSI-Infra Bench",
    "status": "Statistical equivalence",
    "note": "Judge PASS (tier N1). The released code measures 1.82×, checked over 2,000 steps × 4 seeds. Image-generation quality was not evaluated.",
    "trace": "blog/rsi-infra-bench/leaderboard/t-bagel_sft-gneon.html",
    "chip": "nvidia",
    "tier": "n1",
    "bench": true
  },
  {
    "name": "Faster-R3",
    "short": "R3",
    "domain": "mllm",
    "speed": "2.41",
    "workload": "BAGEL 7B-MoT Tree-RL",
    "scope": "Best judged run on RSI-Infra Bench, including the GenEval reward service",
    "status": "Bitwise identical",
    "note": "Judge PASS (tier N0). The released code measures 2.08×, or 1.88× with the optimized reward service on both sides.",
    "trace": "blog/rsi-infra-bench/leaderboard/t-r3-opus.html",
    "chip": "nvidia",
    "tier": "n0",
    "bench": true
  },
  {
    "short": "ProteinMPNN",
    "name": "Faster-ProteinMPNN",
    "domain": "science",
    "speed": "2.25",
    "url": "https://github.com/micky-li-hd/Faster-ProteinMPNN",
    "workload": "ProteinMPNN v_48_020 · full public dataset",
    "scope": "450.65 → 200.52 s/epoch, epochs 2–6",
    "status": "Exploratory comparison",
    "note": "Six of 150 epochs per arm; validation perplexity 5.884 vs 5.934 / 5.897. Not a frozen-judge four-gate PASS or full-training convergence claim.",
    "community": true,
    "chip": "nvidia",
    "tier": "other"
  },
  {
    "name": "Faster-VGGT",
    "short": "VGGT",
    "domain": "3d",
    "speed": "2.19",
    "url": "https://github.com/SuperFCR/Faster-VGGT",
    "workload": "VGGT-1B fine-tuning · Virtual KITTI 2.0.3",
    "scope": "1.9250 → 0.8807 s/iteration",
    "status": "Statistical equivalence",
    "note": "2.19× at tier N2 with 31.7% less peak memory; 1.86× at tier N1. A 41-step run including loading, checkpoint and validation is 1.33× faster.",
    "community": true,
    "chip": "nvidia",
    "tier": "n2"
  },
  {
    "short": "SolarWM-H3",
    "name": "SolarWM-H3",
    "domain": "video",
    "speed": "2.12",
    "low": 1.85,
    "label": "1.85–2.12",
    "url": "https://github.com/Junchao-cs/SolarWM",
    "workload": "MiniMax-H3 33B world model · Stage0.5 / Stage1 / Stage2 · merged upstream",
    "scope": "8× Hopper: 1.85× Stage0.5 FM · 2.12× Stage1 TF-AnyFlow · 1.88× Stage2 SGF",
    "status": "Statistical equivalence · 3σ across 6 seeds + 38 CUDA tests",
    "note": "Merged upstream in SolarWM#25. Alternating ref → cand → ref timing (spread ≤0.05%). Peak allocated VRAM: 78.0 → 101.0 GiB (Stage0.5), 97.8 → 92.2 GiB (Stage1), 116.5 → 112.8 GiB (Stage2). Stage2 deliberately retains FA2 for student replay/score paths.",
    "community": true,
    "chip": "nvidia",
    "tier": "n1",
    "upstream": true
  },
  {
    "name": "Faster-SelfForcing",
    "short": "Self-Forcing",
    "domain": "video",
    "speed": "2.08",
    "workload": "Self-Forcing video DMD training",
    "scope": "Video DMD training",
    "status": "Statistical equivalence",
    "note": "Source-reported PASS under the task judge.",
    "chip": "nvidia",
    "tier": "n1"
  },
  {
    "short": "MiniMax-H3",
    "name": "Faster-MiniMax-H3",
    "domain": "video",
    "speed": "1.86",
    "url": "https://github.com/2018cx/Faster-MiniMax-H3",
    "workload": "MiniMax-H3 FL2VA · BF16 LoRA / ZeRO-3",
    "scope": "LoRA fine-tuning",
    "status": "Statistical equivalence",
    "note": "Source-reported statistical equivalence; see project evidence for the fixed workload.",
    "community": true,
    "chip": "nvidia",
    "tier": "n1"
  },
  {
    "name": "Faster-State",
    "short": "State",
    "domain": "science",
    "speed": "1.68",
    "url": "https://github.com/YHDGD5/Faster-State",
    "workload": "State transition model · Tahoe-100M",
    "scope": "0.371 → 0.2215 s/iteration",
    "status": "Statistical equivalence",
    "note": "Judge PASS (tier N1). 200-step run: training loss within 0.38% of the original. Timed on a shared host with 11–20% run-to-run spread.",
    "community": true,
    "chip": "nvidia",
    "tier": "n1"
  },
  {
    "name": "Faster-DMD",
    "short": "DMD2",
    "domain": "image",
    "speed": "1.67",
    "workload": "DMD2 one-step SD1.5 distillation + GAN",
    "scope": "29.497 → 17.627 s/iteration over 2,000 iterations",
    "status": "Statistical equivalence",
    "note": "FID-30k 8.7030 vs 8.6536 for the baseline, one run each. The judge's earlier check at a smaller batch measured 1.72×.",
    "chip": "nvidia",
    "tier": "n1"
  },
  {
    "short": "LLM2Vec",
    "name": "Faster-LLM2Vec",
    "domain": "llm",
    "speed": "1.60",
    "url": "https://github.com/AI4AI-for-Anything/Faster-LLM2Vec",
    "workload": "Mistral-7B · BF16 LoRA · independent MNTP / SimCSE stages",
    "scope": "1.60× SimCSE; 1.29× MNTP",
    "status": "Statistical equivalence · historical N1 checks",
    "note": "Three seeds, 60 updates each. Full-schedule training, MTEB quality and MNTP-to-SimCSE handoff untested; combined source has not been revalidated on GPU.",
    "community": true,
    "chip": "nvidia",
    "tier": "n1"
  },
  {
    "name": "Faster-JiT",
    "short": "JiT",
    "domain": "image",
    "speed": "1.56",
    "workload": "JiT-B/16 · ImageNet 256 training",
    "scope": "100.02 → 64.04 ms/step",
    "status": "Statistical equivalence",
    "note": "BF16, no FP8. Separate 40-epoch, single-seed check: FID50k 39.07 vs 39.24; 600 epochs not run.",
    "chip": "nvidia",
    "tier": "n1"
  },
  {
    "short": "Protenix",
    "name": "Faster-Protenix",
    "domain": "science",
    "speed": "1.55",
    "url": "https://github.com/micky-li-hd/Faster-Protenix",
    "workload": "Protenix 2.0.0 · 128 updates · crop 384",
    "scope": "1,503.99 → 968.83 s whole process",
    "status": "Manual review",
    "note": "216/216 training and 135/138 normal/EMA comparisons passed; three EMA deviations accepted within reference-repeat variance. Full-corpus convergence outside scope.",
    "community": true,
    "chip": "nvidia",
    "tier": "other"
  },
  {
    "name": "Faster-nnUNet",
    "short": "nnU-Net",
    "domain": "vision",
    "speed": "1.42",
    "url": "https://github.com/cai114514/Faster-nnUNet",
    "workload": "nnU-Net v2 3d_fullres medical image segmentation · MSD Spleen",
    "scope": "81.70 → 57.52 ms/iteration",
    "status": "Statistical equivalence",
    "note": "The baseline already uses torch.compile. A 10-epoch run including validation is 1.54× faster end to end. Not a convergence claim.",
    "community": true,
    "chip": "nvidia",
    "tier": "n1"
  },
  {
    "name": "Faster-SuperMimic",
    "short": "SuperMimic",
    "domain": "embodied",
    "speed": "1.38",
    "url": "https://github.com/hwbhwbhwb/Faster-SuperMimic",
    "workload": "SuperMimic world-model + BPTT training · 40 LAFAN1 clips",
    "scope": "0.0852 → 0.0617 s/iteration",
    "status": "Statistical equivalence",
    "note": "20,000-iteration runs with two seeds per arm: benchmark return 0.862 vs 0.860.",
    "community": true,
    "chip": "nvidia",
    "tier": "n1"
  },
  {
    "name": "Faster-NanoChat",
    "short": "NanoChat",
    "domain": "llm",
    "speed": "1.26",
    "workload": "D24 (~1.384B) · Tensorwise FP8 training",
    "scope": "Best judged run on RSI-Infra Bench",
    "status": "Statistical equivalence",
    "note": "Judge PASS (tier N1). For Faster-NanoChat, the project owner reports 1.20×; its published timing is 1.0744×. Full-schedule BPB/CORE evaluation was not run.",
    "community": true,
    "trace": "blog/rsi-infra-bench/leaderboard/t-nanochat-gneon.html",
    "chip": "nvidia",
    "tier": "n1",
    "bench": true
  },
  {
    "short": "FermiNet",
    "name": "Faster-FermiNet",
    "domain": "science",
    "speed": "1.25",
    "url": "https://github.com/sen-ye/faster-ferminet",
    "workload": "Fe / Kr / Cd / Xe all-electron training · KFAC",
    "scope": "Geometric mean steady-state step speedup across four atoms",
    "status": "Bitwise identical",
    "note": "Frozen timing and bitwise gates PASS across all four atoms; 8- and 110-step checks. Compilation/warmup excluded; full convergence not run.",
    "community": true,
    "chip": "nvidia",
    "tier": "n0"
  },
  {
    "short": "3DGS (Mip-NeRF360)",
    "name": "Original 3DGS",
    "domain": "3d",
    "speed": "1.13",
    "url": "https://github.com/HaoqinHong/Physics-Informed-Deformable-Gaussian-Splatting-ResearchBoost",
    "workload": "Mip-NeRF360 · bonsai / bicycle / garden",
    "scope": "4,269.73 → 3,773.86 s total; three full 30,000-step pipelines",
    "status": "Task metric · held-out-view PSNR",
    "note": "Frozen judge INCORRECT: 11 numerical violations remain unresolved; no formal acceptance. ΔPSNR −0.014 to +0.038 dB. One eligible timing pair per scene; noise not estimated.",
    "community": true,
    "chip": "nvidia",
    "tier": "other"
  }
];
const domains = [
  {id:'llm', name:'LLM'},
  {id:'mllm', name:'MLLM'},
  {id:'image', name:'Image Generation'},
  {id:'video', name:'Video Generation'},
  {id:'embodied', name:'Embodied AI'},
  {id:'science', name:'AI for Science'},
  {id:'3d', name:'3D Reconstruction'},
  {id:'vision', name:'Computer Vision'}
];
const tracks = [
  {id:'all', name:'All'},
  {id:'upstream', name:'Upstream Merged'},
  {id:'bench', name:'RSI-Infra Bench'}
];
const chips = [
  {id:'all', name:'All'},
  {id:'nvidia', name:'NVIDIA'},
  {id:'musa', name:'MUSA'}
];
const tiers = [
  {id:'all', name:'All'},
  {id:'n0', name:'N0 Bitwise'},
  {id:'n1', name:'N1 Statistical'},
  {id:'n2', name:'N2 Precision'},
  {id:'other', name:'Task / Other'}
];
const benchModels = [
  {rank:1,  name:'Gemini 4 Neon',           icon:'lg-gemini-color',   score:43.34, cost:'$606',   pareto:true,  href:'m-gneon.html'},
  {rank:2,  name:'Gemini 4 Helium',         icon:'lg-gemini-color',   score:41.25, cost:'$532',   pareto:true,  href:'m-ghelium.html'},
  {rank:3,  name:'Claude Opus 5.5',         icon:'lg-claude-color',   score:40.00, cost:'$644',   href:'m-opus.html'},
  {rank:4,  name:'Claude Sonnet 5.5',       icon:'lg-claude-color',   score:36.67, cost:'$406',   pareto:true,  href:'m-sonnet.html'},
  {rank:5,  name:'GPT-6.3 Astra',           icon:'lg-openai',         score:35.29, cost:'$380',   pareto:true,  href:'m-astra63.html'},
  {rank:6,  name:'Gemini 4 Carbon',         icon:'lg-gemini-color',   score:31.99, cost:'$813',   href:'m-gcarbon.html'},
  {rank:7,  name:'Gemini 4 Hydrogen',       icon:'lg-gemini-color',   score:31.85, cost:'$622',   href:'m-ghydrogen.html'},
  {rank:8,  name:'GPT-6.2 Astra',           icon:'lg-openai',         score:28.54, cost:'$573',   href:'m-astra62.html'},
  {rank:9,  name:'DeepSeek V4.1 Flash-1214',icon:'lg-deepseek-color', score:26.56, cost:'$121',   pareto:true,  href:'m-dsc1214.html'},
  {rank:10, name:'MiniMax M4',              icon:'lg-minimax-color',  score:22.68, cost:null,     adopted:true, href:'m-m4.html'},
  {rank:11, name:'GPT-6.2 Sol',             icon:'lg-openai',         score:22.32, cost:'$131',   href:'m-sol62.html'},
  {rank:12, name:'GLM-5.4',                 icon:'lg-zhipu-color',    score:20.88, cost:'$334',   href:'m-glm54.html'},
  {rank:13, name:'MiniMax M3.1 Flash',      icon:'lg-minimax-color',  score:20.60, cost:'$44',    pareto:true,  href:'m-mm.html'},
  {rank:14, name:'Claude Haiku 5.5',        icon:'lg-claude-color',   score:19.76, cost:'$222',   href:'m-haiku.html'},
  {rank:15, name:'Qwen4-Max',               icon:'lg-qwen-color',     score:15.54, cost:'$121',   href:'m-qwen4.html'},
  {rank:16, name:'Step-5 Preview',          icon:'lg-stepfun-color',  score:14.64, cost:'$501',   href:'m-step5.html'},
  {rank:17, name:'DeepSeek V4.1 Flash-1017',icon:'lg-deepseek-color', score:14.27, cost:'$25',    pareto:true,  href:'m-ds.html'},
  {rank:18, name:'GLM-5.3',                 icon:'lg-zhipu-color',    score:13.78, cost:'$444',   href:'m-glm.html'},
  {rank:19, name:'GPT-6 Astra',             icon:'lg-openai',         score:13.25, cost:'$1,158', nerf:true,    href:'m-astra.html'},
  {rank:20, name:'Kimi k3.1-pro',           icon:'lg-kimi-color',     score:10.00, cost:'$198',   href:'m-kimi.html'},
  {rank:21, name:'Hy4',                     icon:'lg-hunyuan-color',  score:2.43,  cost:'$54',    href:'m-hy4.html'}
];

document.documentElement.classList.remove('no-js');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const repoUrl = project => project.url || `https://github.com/AI4AI-for-Anything/${encodeURIComponent(project.name)}`;
const DOMAIN_ID_MAP = {
  llm: 'llm',
  mllm: 'mllm',
  img: 'image',
  vid: 'video',
  emb: 'embodied',
  sci: 'science',
  '3d': '3d',
  cv: 'vision'
};
let activeProjects = projectData.slice();
let activeDomains = domains.slice();
let activeChips = chips.slice();

function updateHeroStats() {
  const speeds = activeProjects.map(p => Number(p.speed));
  const lowSpeeds = activeProjects.map(p => p.low || Number(p.speed));
  if (!speeds.length) return;
  document.querySelectorAll('[data-total-domains]').forEach(el => { el.textContent = activeDomains.length; });
  document.querySelectorAll('[data-total-projects]').forEach(el => { el.textContent = activeProjects.length; });
  // Speedups are ratios, so the hero reports their geometric mean.
  const mean = Math.exp(speeds.reduce((sum, s) => sum + Math.log(s), 0) / speeds.length);
  document.querySelectorAll('[data-speed-mean]').forEach(el => { el.textContent = `${Math.exp(lowSpeeds.reduce((sum, s) => sum + Math.log(s), 0) / lowSpeeds.length).toFixed(2)}–${mean.toFixed(2)}`; });
  document.querySelectorAll('[data-speed-max]').forEach(el => { el.textContent = Math.max(...speeds).toFixed(2); });
}
updateHeroStats();

/* ---------- Clipboard helper (works on HTTPS and intranet HTTP) ---------- */
async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.append(ta);
  ta.select();
  const ok = document.execCommand('copy');
  ta.remove();
  if (!ok) throw new Error('Copy unavailable');
}

/* ---------- Hero Quick Start: One-Click Copy Prompt ---------- */
(() => {
  const qs = document.querySelector('.hero-qs');
  if (!qs) return;
  const PROMPT = 'Use ResearchBoost-Agent (https://github.com/DAGroup-PKU/ResearchBoost-Agent) to speed up my training.\nClone it outside my repository and follow goal/templates/FORMULATOR_BRIEF.md from section 0.5.';
  const CMDS = {
    claude: '$ claude',
    codex: '$ codex',
    agy: '$ agy'
  };
  const tabs = qs.querySelectorAll('[data-qs-engine]');
  const cmdEl = qs.querySelector('#qs-cmd');
  const copyBtn = qs.querySelector('#qs-copy');
  const copyLabel = copyBtn?.querySelector('span');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    const engine = tab.dataset.qsEngine;
    tabs.forEach(t => t.setAttribute('aria-selected', String(t === tab)));
    if (cmdEl && CMDS[engine]) cmdEl.textContent = CMDS[engine];
  }));
  if (copyBtn) {
    let resetTimer = 0;
    copyBtn.addEventListener('click', async () => {
      try {
        await copyTextToClipboard(PROMPT);
        copyBtn.classList.add('is-copied');
        if (copyLabel) copyLabel.textContent = 'Copied';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (copyLabel) copyLabel.textContent = 'Copy';
        }, 1800);
      } catch (_) {
        if (copyLabel) copyLabel.textContent = 'Copy failed';
      }
    });
  }
})();

/* ---------- Results ladder: full interactive leaderboard (auto-synced with cases.json) ---------- */
(() => {
  const ladder = document.querySelector('.ladder');
  const filters = document.querySelector('.filters');
  const subFilters = document.querySelector('.filters-sub');
  const panel = document.querySelector('.ladder-wrap');
  const more = document.querySelector('.results-more');
  if (!ladder || !filters || !panel || !more) return;
  const rowsHost = ladder.querySelector('.ladder-rows');
  const axisHost = ladder.querySelector('.ladder-axis');
  const tierMeta = {
    n0: {label: 'N0 Bitwise', cls: 't-n0'},
    n1: {label: 'N1 Statistical', cls: 't-n1'},
    n2: {label: 'N2 Precision', cls: 't-n2'},
    other: {label: 'Task / Other', cls: ''}
  };
  const VALIDATION_TEXT = {
    bitwise: 'Bitwise identical (Tier N0)',
    stat: 'Statistical equivalence',
    task: 'Task metric validation',
    explore: 'Exploratory comparison',
    manual: 'Manual review'
  };
  const CHIP_LABEL = {nvidia: 'NVIDIA', musa: 'MUSA', ascend: 'Ascend'};

  // Lookup embedded curated notes by short name / project name so live cases.json merges cleanly.
  const curatedByKey = new Map();
  const normKey = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  projectData.forEach(p => {
    curatedByKey.set(normKey(p.short), p);
    curatedByKey.set(normKey(p.name), p);
  });

  let activeDomain = 'all';
  let activeTrack = 'all';
  let activeChip = 'all';
  let activeTier = 'all';
  let expanded = false;
  let lastSig = '';

  const domainName = id => (activeDomains.find(d => d.id === id) || {name: id}).name;

  function axisConfig(maxSpeed) {
    if (maxSpeed <= 10) return {max: 10, ticks: [1, 1.5, 2, 3, 5, 10]};
    if (maxSpeed <= 20) return {max: 20, ticks: [1, 2, 3, 5, 10, 20]};
    const top = Math.ceil(maxSpeed / 10) * 10;
    return {max: top, ticks: [1, 2, 5, 10, Math.round(top / 2), top]};
  }

  function renderAll() {
    const maxSpeed = Math.max(10, ...activeProjects.map(p => Number(p.speed) || 1));
    const {max: MAX, ticks} = axisConfig(maxSpeed);
    const pos = s => Math.max(0, Math.min(100, Math.log(Math.max(1, s)) / Math.log(MAX) * 100));

    axisHost.innerHTML = `<div class="l-grid" style="height:100%"><span></span><span>project</span><div class="ax">${ticks.map(t => `<span style="left:${pos(t)}%">${t}×</span>`).join('')}</div><span style="text-align:right">speedup</span></div>`;

    const sorted = [...activeProjects].sort((a, b) => Number(b.speed) - Number(a.speed));
    rowsHost.innerHTML = sorted.map((p, k) => {
      const id = `detail-${p.short.toLowerCase().replace(/[^a-z0-9]+/g, '')}-${k}`;
      const tm = tierMeta[p.tier] || tierMeta.other;
      const chipTag = p.chip && p.chip !== 'nvidia'
        ? `<span class="l-tag t-musa">${esc(CHIP_LABEL[p.chip] || p.chip.toUpperCase())}</span>`
        : '';
      const tags = [
        `<span class="l-tag ${tm.cls}">${esc(tm.label)}</span>`,
        p.upstream ? '<span class="l-tag t-up">Upstream</span>' : '',
        p.bench ? '<span class="l-tag t-bn">Bench</span>' : '',
        chipTag
      ].filter(Boolean).join('');
      const extraLinks = [
        p.trace ? `<a class="text-link" href="${esc(p.trace)}">Run trace ↗</a>` : '',
        p.workLog && p.workLog !== p.trace ? `<a class="text-link" href="${esc(p.workLog)}">Work log ↗</a>` : '',
        p.reportUrl && !p.trace ? `<a class="text-link" href="${esc(p.reportUrl)}">Report ↗</a>` : ''
      ].filter(Boolean).join(' · ');
      return `<div class="lrow" data-domain="${esc(p.domain)}" data-chip="${esc(p.chip)}" data-tier="${esc(p.tier)}" data-upstream="${p.upstream ? '1' : '0'}" data-bench="${p.bench ? '1' : '0'}"><div>`
        + `<button class="lbtn l-grid" type="button" aria-expanded="false" aria-controls="${id}">`
        + `<span class="l-rank">${String(k + 1).padStart(2, '0')}</span>`
        + `<span class="l-name"><strong>${esc(p.short)}</strong><small><i>${esc(domainName(p.domain))}</i>${p.community ? ' · Community' : ''}</small><span class="l-tags">${tags}</span></span>`
        + `<span class="l-track" aria-hidden="true"><span class="l-line" style="--p:${pos(Number(p.speed)).toFixed(2)};--k:${k}"></span>${p.low ? `<span class="l-range" style="left:${pos(p.low)}%;width:${pos(Number(p.speed))-pos(p.low)}%"></span>` : ''}<span class="l-dot${p.estimate ? ' est' : ''}" style="--p:${pos(Number(p.speed)).toFixed(2)};--k:${k}"></span></span>`
        + `<span class="l-val">${esc(p.label || Number(p.speed).toFixed(2))}<small>×</small>${p.estimate ? '<span class="l-est" aria-label="estimated">est.</span>' : ''}</span></button>`
        + `<div class="ldetail" id="${id}" hidden><div><div class="ldetail-inner"><a class="text-link" href="${esc(repoUrl(p))}">${esc(p.name)} ↗</a><dl><dt>Workload</dt><dd>${esc(p.workload)}</dd><dt>Measured</dt><dd>${esc(p.label || Number(p.speed).toFixed(2))}× · ${esc(p.scope)}${p.estimate ? ' (estimated)' : ''}</dd><dt>Correctness</dt><dd>${esc(p.status)}</dd><dt>Notes</dt><dd>${esc(p.note)}${extraLinks ? ' ' + extraLinks : ''}</dd></dl></div></div></div>`
        + `</div></div>`;
    }).join('') + `<div class="ladder-empty" id="ladder-empty" hidden>No workloads match this filter combination.<button type="button" data-reset-filters>Reset filters</button></div>`;

    const choices = [{id:'all', name:'All'}, ...activeDomains];
    filters.innerHTML = choices.map(c => `<button type="button" data-filter="${esc(c.id)}" aria-pressed="false" aria-controls="ladder-panel">${esc(c.name)} <small>${c.id === 'all' ? activeProjects.length : activeProjects.filter(p => p.domain === c.id).length}</small></button>`).join('');

    if (subFilters) {
      const trackCount = id => id === 'all' ? activeProjects.length : activeProjects.filter(p => id === 'upstream' ? p.upstream : p.bench).length;
      const trackHtml = tracks.map(t => `<button type="button" data-track-filter="${t.id}" aria-pressed="false">${esc(t.name)} <small>${trackCount(t.id)}</small></button>`).join('');
      const chipHtml = activeChips.map(c => `<button type="button" data-chip-filter="${esc(c.id)}" aria-pressed="false">${esc(c.name)} <small>${c.id === 'all' ? activeProjects.length : activeProjects.filter(p => p.chip === c.id).length}</small></button>`).join('');
      const tierHtml = tiers.map(t => `<button type="button" data-tier-filter="${t.id}" aria-pressed="false">${esc(t.name)} <small>${t.id === 'all' ? activeProjects.length : activeProjects.filter(p => p.tier === t.id).length}</small></button>`).join('');
      subFilters.innerHTML = `<div class="filter-group"><span>Track</span>${trackHtml}</div><div class="filter-group"><span>Chip</span>${chipHtml}</div><div class="filter-group"><span>Tier</span>${tierHtml}</div><div class="filter-meta"><span id="filter-count"></span><button type="button" class="filter-reset" id="filter-reset" hidden>Reset</button></div>`;
    }

    show();
  }

  function show() {
    const emptyEl = document.getElementById('ladder-empty');
    const countEl = document.getElementById('filter-count');
    const resetBtn = document.getElementById('filter-reset');
    const isDefault = activeDomain === 'all' && activeTrack === 'all' && activeChip === 'all' && activeTier === 'all';
    filters.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === activeDomain)));
    if (subFilters) {
      subFilters.querySelectorAll('[data-track-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.trackFilter === activeTrack)));
      subFilters.querySelectorAll('[data-chip-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.chipFilter === activeChip)));
      subFilters.querySelectorAll('[data-tier-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tierFilter === activeTier)));
    }
    const rows = [...rowsHost.querySelectorAll('.lrow')];
    const matched = rows.filter(r =>
      (activeDomain === 'all' || r.dataset.domain === activeDomain)
      && (activeTrack === 'all' || (activeTrack === 'upstream' ? r.dataset.upstream === '1' : r.dataset.bench === '1'))
      && (activeChip === 'all' || r.dataset.chip === activeChip)
      && (activeTier === 'all' || r.dataset.tier === activeTier)
    );
    const matchedSet = new Set(matched);
    let shown = 0;
    let rank = 0;
    rows.forEach(row => {
      const inMatch = matchedSet.has(row);
      const visible = inMatch && (!isDefault || expanded || shown < 6);
      row.hidden = !visible;
      if (!visible) {
        row.querySelector('.lbtn').setAttribute('aria-expanded', 'false');
        const detail = row.querySelector('.ldetail');
        detail.hidden = true;
        detail.classList.remove('is-open');
      } else {
        shown++;
        row.querySelector('.l-rank').textContent = String(++rank).padStart(2, '0');
      }
    });
    if (emptyEl) emptyEl.hidden = matched.length > 0;
    more.hidden = !isDefault;
    more.textContent = expanded ? 'Show top 6' : `View all ${activeProjects.length} results`;
    more.setAttribute('aria-expanded', String(expanded));
    if (countEl) countEl.textContent = isDefault ? (expanded ? `All ${activeProjects.length} shown` : `Showing top ${Math.min(6, activeProjects.length)} of ${activeProjects.length}`) : `${matched.length} of ${activeProjects.length} matched`;
    if (resetBtn) resetBtn.hidden = isDefault;
    if (reducedMotion.matches) ladder.classList.add('is-in');
    else requestAnimationFrame(() => requestAnimationFrame(() => ladder.classList.add('is-in')));
  }

  function resetAll() {
    activeDomain = 'all'; activeTrack = 'all'; activeChip = 'all'; activeTier = 'all'; expanded = false;
    show();
  }

  const INITIATOR_HANDLES = new Set([
    'ydove0324', 'henry-y', 'dodododddo', 'purshow', 'jrchennnn',
    'gongshukai', 'enderfga', 'wenhaochai'
  ]);

  function syncContributors(casesList) {
    const grid = document.querySelector('#about-us section[aria-label="Contributors"] .team-grid');
    if (!grid || !Array.isArray(casesList)) return;
    const known = new Set(INITIATOR_HANDLES);
    grid.querySelectorAll('a[href*="github.com/"]').forEach(a => {
      const m = (a.getAttribute('href') || '').match(/github\.com\/([^/?#]+)/i);
      if (m) known.add(m[1].toLowerCase());
    });
    casesList.forEach(c => {
      const handle = String(c.contributor || '').trim().replace(/^@/, '');
      if (!handle || !/^[A-Za-z0-9-]+$/.test(handle)) return;
      const key = handle.toLowerCase();
      if (known.has(key)) return;
      known.add(key);
      const li = document.createElement('li');
      li.className = 'team-person';
      const a = document.createElement('a');
      a.href = `https://github.com/${encodeURIComponent(handle)}`;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.append(document.createTextNode(`@${handle}`));
      const arrow = document.createElement('span');
      arrow.className = 'team-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = ' ↗';
      a.append(arrow);
      li.append(a);
      grid.append(li);
    });
  }

  function applyCasesPayload(payload) {
    if (!payload || payload.schema !== 'rba-cases@1' || !Array.isArray(payload.cases) || !payload.cases.length) return;
    syncContributors(payload.cases);
    const mappedDomains = (payload.domains || []).map(d => ({
      id: DOMAIN_ID_MAP[d.id] || d.id,
      name: d.name_en || d.id
    }));
    const mappedProjects = payload.cases.map(c => {
      const base = curatedByKey.get(normKey(c.short_name)) || curatedByKey.get(normKey(c.project)) || null;
      const domId = DOMAIN_ID_MAP[c.domain] || c.domain;
      const chipId = String(c.chip || base?.chip || 'nvidia').toLowerCase();
      const rawTier = String(c.tier || '').toLowerCase();
      const tierId = base ? base.tier : (['n0', 'n1', 'n2'].includes(rawTier) ? rawTier : 'other');
      const label = (c.speedup_label || '').replace(/×$/, '') || Number(c.speedup_hi).toFixed(2);
      const isRange = Number(c.speedup_hi) > Number(c.speedup_lo);
      const reportUrl = c.report_url ? `https://github.com/DAGroup-PKU/ResearchBoost-Agent/blob/main/${c.report_url}` : null;
      return {
        name: c.project || base?.name || c.short_name,
        short: c.short_name || base?.short || c.project,
        domain: domId,
        speed: String(c.speedup_hi),
        low: isRange ? Number(c.speedup_lo) : undefined,
        label: isRange ? label : (base?.label || label),
        estimate: Boolean(c.estimate),
        url: base?.url || c.repo_url,
        workload: base?.workload || c.workload_en || '',
        scope: base?.scope || c.hardware || 'Measured against frozen baseline',
        status: base?.status || VALIDATION_TEXT[c.validation] || `Tier ${c.tier || 'N1'}`,
        note: base?.note || (c.contributor ? `Contributed by @${c.contributor}. Verified ResearchBoost-Agent case.` : 'Verified ResearchBoost-Agent case.'),
        trace: base?.trace || c.agent_trace_url || null,
        workLog: c.trace_url || null,
        reportUrl,
        community: Boolean(c.is_community),
        chip: chipId,
        tier: tierId,
        upstream: Boolean(c.is_upstream_merged),
        bench: Boolean(c.is_bench_run)
      };
    });
    const seenChips = new Set(['nvidia', 'musa']);
    mappedProjects.forEach(p => { if (p.chip) seenChips.add(p.chip); });
    const mappedChips = [{id: 'all', name: 'All'}, ...[...seenChips].map(id => ({id, name: CHIP_LABEL[id] || id.toUpperCase()}))];

    const sig = JSON.stringify([mappedDomains, mappedProjects]);
    if (sig === lastSig) return;
    lastSig = sig;
    activeDomains = mappedDomains.length ? mappedDomains : domains.slice();
    activeProjects = mappedProjects;
    activeChips = mappedChips;
    updateHeroStats();
    renderAll();
  }

  async function fetchJsonWithTimeout(url, ms) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : 0;
    try {
      const res = await fetch(url, {cache: 'no-cache', signal: ctrl ? ctrl.signal : undefined});
      if (!res.ok) return null;
      return await res.json();
    } catch (_) {
      return null;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  rowsHost.addEventListener('click', event => {
    const button = event.target.closest('.lbtn');
    if (button) {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      const detail = document.getElementById(button.getAttribute('aria-controls'));
      if (detail) {
        detail.hidden = !open;
        detail.classList.toggle('is-open', open);
      }
      return;
    }
    if (event.target.closest('[data-reset-filters]')) resetAll();
  });

  filters.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (button) { activeDomain = button.dataset.filter; expanded = false; show(); }
  });
  if (subFilters) {
    subFilters.addEventListener('click', event => {
      const tr = event.target.closest('[data-track-filter]');
      if (tr) { activeTrack = tr.dataset.trackFilter; expanded = false; show(); return; }
      const cb = event.target.closest('[data-chip-filter]');
      if (cb) { activeChip = cb.dataset.chipFilter; expanded = false; show(); return; }
      const tb = event.target.closest('[data-tier-filter]');
      if (tb) { activeTier = tb.dataset.tierFilter; expanded = false; show(); return; }
      if (event.target.closest('#filter-reset')) resetAll();
    });
  }
  more.addEventListener('click', () => { expanded = !expanded; show(); });
  renderAll();

  // Layer 1: same-origin synced data/cases.json (fast & works everywhere);
  // Layer 2: live GitHub raw cases.json (picks up merges within minutes before the 6h cron runs).
  (async () => {
    const local = await fetchJsonWithTimeout('data/cases.json', 2500);
    if (local) applyCasesPayload(local);
    const live = await fetchJsonWithTimeout(
      'https://raw.githubusercontent.com/DAGroup-PKU/ResearchBoost-Agent/main/docs/results/cases.json',
      4000
    );
    if (live) applyCasesPayload(live);
  })();
})();

/* ---------- § 04 RSI-Infra Bench: embedded horizontal bars + Pareto tooltip ---------- */
(() => {
  const host = document.getElementById('bench-bars');
  const toggle = document.getElementById('bench-bars-toggle');
  const paretoSvg = document.querySelector('#mini-bench svg.pareto');
  const tip = document.getElementById('bench-tip');
  if (host) {
    const MAX_ECI = 50;
    let showAll = false;
    function renderBars() {
      const list = showAll ? benchModels : benchModels.slice(0, 10);
      host.innerHTML = list.map(m => {
        const fillCls = m.rank === 1 ? 'c1' : m.rank === 2 ? 'c2' : m.rank === 3 ? 'c3' : (m.adopted ? 'adopt-bar' : '');
        const pills = [
          m.adopted ? '<span class="bbar-pill adopt">Adopted</span>' : '',
          m.pareto ? '<span class="bbar-pill pareto">Pareto</span>' : '',
          m.nerf ? '<span class="bbar-pill nerf">suspected nerf</span>' : ''
        ].filter(Boolean).join('');
        return `<a class="bbar${m.rank <= 3 ? ' is-top' : ''}" href="blog/rsi-infra-bench/leaderboard/${m.href}" title="View ${esc(m.name)} traces (${m.score.toFixed(2)} ECI${m.cost ? ', ' + m.cost : ''})">`
          + `<span class="bbar-rank">#${m.rank}</span>`
          + `<span class="bbar-ico" aria-hidden="true"><svg><use href="#${m.icon}"/></svg></span>`
          + `<span class="bbar-name"><span>${esc(m.name)}</span>${pills}</span>`
          + `<span class="bbar-track"><span class="bbar-fill ${fillCls}" style="width:${(m.score / MAX_ECI * 100).toFixed(2)}%"></span></span>`
          + `<span class="bbar-score">${m.score.toFixed(2)}</span></a>`;
      }).join('');
      if (toggle) {
        toggle.textContent = showAll ? 'Show top 10 models' : `Show all ${benchModels.length} models`;
        toggle.setAttribute('aria-expanded', String(showAll));
      }
    }
    if (toggle) toggle.addEventListener('click', () => { showAll = !showAll; renderBars(); });
    renderBars();
  }
    if (paretoSvg && tip) {
    paretoSvg.querySelectorAll('g[data-tip]').forEach(g => {
      g.addEventListener('mouseenter', e => {
        tip.textContent = g.getAttribute('data-tip');
        tip.style.display = 'block';
        tip.style.left = `${Math.min(e.clientX + 14, window.innerWidth - 296)}px`;
        tip.style.top = `${Math.max(e.clientY - 40, 12)}px`;
      });
      g.addEventListener('mousemove', e => {
        tip.style.left = `${Math.min(e.clientX + 14, window.innerWidth - 296)}px`;
        tip.style.top = `${Math.max(e.clientY - 40, 12)}px`;
      });
      g.addEventListener('mouseleave', () => { tip.style.display = 'none'; });
    });
  }
})();

/* ---------- Re-align hash anchor (e.g. #wishing-list) after dynamic sections mount ---------- */
if (location.hash && location.hash.length > 1) {
  requestAnimationFrame(() => {
    try {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) target.scrollIntoView({behavior: 'auto'});
    } catch (_) { /* Ignore malformed hashes. */ }
  });
}

/* ---------- Header menu ---------- */
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
function closeMenu() { menuButton.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); }
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') { closeMenu(); menuButton.focus(); } });

/* ---------- Wishing List ---------- */
const form = document.querySelector('#wish-form');
const feedback = document.querySelector('#form-feedback');
function wishTemplate() {
  const data = new FormData(form);
  return `ResearchBoost Wishing List\n\nEmail: ${data.get('email') || '[your email]'}\nRepository: ${data.get('repository') || '[repository URL]'}\nGPU support: ${data.get('gpu') || '[available GPUs, or none]'}\nMinimum compute budget: ${data.get('compute') || '[minimum reproduction budget]'}\n\nWorkload & notes:\n${data.get('notes') || '[bottleneck, target improvement, and correctness checks]'}\n\nI understand cases are selected based on available resources and reproducible evaluation.`;
}
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  window.location.href = `mailto:ydove1031@gmail.com?subject=${encodeURIComponent('ResearchBoost Wishing List — workload proposal')}&body=${encodeURIComponent(wishTemplate())}`;
  feedback.textContent = 'Email draft requested. Review it in your email app before sending. If no app opens, use Copy template.';
});
document.querySelector('#copy-template').addEventListener('click', async () => {
  const text = wishTemplate();
  try {
    await copyTextToClipboard(text);
    feedback.textContent = 'Template copied. Paste it into an email to ydove1031@gmail.com. Nothing has been sent.';
  } catch (_) { feedback.textContent = 'Clipboard access is unavailable. Select your form text and email it to ydove1031@gmail.com.'; }
});

/* ---------- Public GitHub star count; refresh while the page is visible ---------- */
(() => {
  const nodes = document.querySelectorAll('[data-star-count]');
  if (!nodes.length) return;
  const key = 'researchboost-stars:DAGroup-PKU/ResearchBoost-Agent';
  const interval = 5 * 60 * 1000;
  let lastAttempt = 0;
  let inFlight = false;
  let cached = null;
  const valid = count => Number.isSafeInteger(count) && count >= 0;
  function render(record, stale) {
    nodes.forEach(node => {
      node.textContent = record ? record.count.toLocaleString('en-US') : '—';
      const label = record ? `${record.count.toLocaleString('en-US')} GitHub stars${stale ? ' (cached; refresh unavailable)' : ''}` : 'GitHub star count unavailable';
      node.setAttribute('aria-label', label);
      node.title = record ? `${label}. Last fetched ${new Date(record.at).toLocaleString()}` : label;
      node.dataset.state = record ? (stale ? 'cached' : 'live') : 'unavailable';
    });
  }
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    if (stored && valid(stored.count) && Number.isFinite(stored.at)) cached = stored;
  } catch (_) { /* Storage is optional. */ }
  render(cached, true);
  async function refresh() {
    if (document.hidden || inFlight || (lastAttempt && Date.now() - lastAttempt < interval)) return;
    inFlight = true;
    lastAttempt = Date.now();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch('https://api.github.com/repos/DAGroup-PKU/ResearchBoost-Agent', {
        headers: {Accept: 'application/vnd.github+json'}, signal: controller.signal, cache: 'no-store', credentials: 'omit'
      });
      if (!response.ok) throw new Error('GitHub request failed');
      const data = await response.json();
      if (!valid(data.stargazers_count)) throw new Error('Invalid GitHub count');
      cached = {count: data.stargazers_count, at: Date.now()};
      render(cached, false);
      try { localStorage.setItem(key, JSON.stringify(cached)); } catch (_) { /* Storage is optional. */ }
    } catch (_) { render(cached, true); }
    finally { clearTimeout(timeout); inFlight = false; }
  }
  refresh();
  setInterval(refresh, interval);
  document.addEventListener('visibilitychange', refresh);
})();
