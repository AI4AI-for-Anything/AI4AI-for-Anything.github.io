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
    "note": "All 8 ranks match across two epoch boundaries: losses, learning rates, batches, validation metrics, final parameters and optimizer state. No full training run or RoboTwin evaluation."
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
    "note": "Seconds per image with the model loaded. Only refiner pixels differ, by rounding (PSNR 57–59 dB). One cold run including model loading is 1.36–2.50× faster."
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
    "note": "Judge PASS (tier N1). The baseline already uses upstream’s accelerated rasterizer. Scene loading is not timed."
  },
  {
    "name": "Faster-RAE",
    "short": "RAE",
    "domain": "image",
    "speed": "5.41",
    "workload": "Stage-1 decoder + GAN training",
    "scope": "8,381.01 → 1,547.90 ms per effective iteration",
    "status": "Statistical equivalence",
    "note": "Not the complete 16-epoch runtime. RAE is a representation autoencoder, not a VAE."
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
    "community": true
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
    "community": true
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
    "note": "Seven-task smoke checks, 2–10 episodes/job; the full 10,000-episode run was not performed."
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
    "community": true
  },
  {
    "name": "Faster-FastWAM",
    "short": "FastWAM",
    "domain": "embodied",
    "speed": "3.46",
    "workload": "FastWAM-LIBERO training recipe",
    "scope": "1,541.4 → 445.7 ms/iteration",
    "status": "Task metric · LIBERO evaluation reproduced",
    "note": "LIBERO overall: release checkpoint 97.15%, faster run 96.90%. Not a claim of bitwise equivalence."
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
    "community": true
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
    "trace": "blog/rsi-infra-bench/leaderboard/t-llava-gneon.html"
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
    "community": true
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
    "label": "2.2–3.0"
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
    "label": "2.54–2.77"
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
    "trace": "blog/rsi-infra-bench/leaderboard/t-yoco-opus.html"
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
    "community": true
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
    "trace": "blog/rsi-infra-bench/leaderboard/t-bagel_sft-gneon.html"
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
    "trace": "blog/rsi-infra-bench/leaderboard/t-r3-opus.html"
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
    "community": true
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
    "community": true
  },
  {
    "name": "Faster-SelfForcing",
    "short": "Self-Forcing",
    "domain": "video",
    "speed": "2.08",
    "workload": "Self-Forcing video DMD training",
    "scope": "Video DMD training",
    "status": "Statistical equivalence",
    "note": "Source-reported PASS under the task judge."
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
    "community": true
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
    "community": true
  },
  {
    "name": "Faster-DMD",
    "short": "DMD2",
    "domain": "image",
    "speed": "1.67",
    "workload": "DMD2 one-step SD1.5 distillation + GAN",
    "scope": "29.497 → 17.627 s/iteration over 2,000 iterations",
    "status": "Statistical equivalence",
    "note": "FID-30k 8.7030 vs 8.6536 for the baseline, one run each. The judge's earlier check at a smaller batch measured 1.72×."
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
    "community": true
  },
  {
    "name": "Faster-JiT",
    "short": "JiT",
    "domain": "image",
    "speed": "1.56",
    "workload": "JiT-B/16 · ImageNet 256 training",
    "scope": "100.02 → 64.04 ms/step",
    "status": "Statistical equivalence",
    "note": "BF16, no FP8. Separate 40-epoch, single-seed check: FID50k 39.07 vs 39.24; 600 epochs not run."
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
    "community": true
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
    "community": true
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
    "community": true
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
    "trace": "blog/rsi-infra-bench/leaderboard/t-nanochat-gneon.html"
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
    "community": true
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
    "community": true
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

document.documentElement.classList.remove('no-js');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const repoUrl = project => project.url || `https://github.com/AI4AI-for-Anything/${encodeURIComponent(project.name)}`;
{
  const speeds = projectData.map(p => Number(p.speed));
  const lowSpeeds = projectData.map(p => p.low || Number(p.speed));
  document.querySelectorAll('[data-total-domains]').forEach(el => { el.textContent = domains.length; });
  document.querySelectorAll('[data-total-projects]').forEach(el => { el.textContent = projectData.length; });
  // Speedups are ratios, so the hero reports their geometric mean.
  const mean = Math.exp(speeds.reduce((sum, s) => sum + Math.log(s), 0) / speeds.length);
  document.querySelectorAll('[data-speed-mean]').forEach(el => { el.textContent = `${Math.exp(lowSpeeds.reduce((sum, s) => sum + Math.log(s), 0) / lowSpeeds.length).toFixed(2)}–${mean.toFixed(2)}`; });
  document.querySelectorAll('[data-speed-max]').forEach(el => { el.textContent = Math.max(...speeds).toFixed(2); });
}

/* ---------- Results ladder: every project on one log axis ---------- */
(() => {
  const ladder = document.querySelector('.ladder');
  const filters = document.querySelector('.filters');
  const panel = document.querySelector('.ladder-wrap');
  const more = document.querySelector('.results-more');
  if (!ladder || !filters || !panel || !more) return;
  const rowsHost = ladder.querySelector('.ladder-rows');
  const MAX = 10;
  const pos = s => Math.log(s) / Math.log(MAX) * 100;
  const domainName = id => domains.find(d => d.id === id).name;
  ladder.querySelector('.ladder-axis').innerHTML = `<div class="l-grid" style="height:100%"><span></span><span>project</span><div class="ax">${[1, 1.5, 2, 3, 5, 10].map(t => `<span style="left:${pos(t)}%">${t}×</span>`).join('')}</div><span style="text-align:right">speedup</span></div>`;

  const sorted = [...projectData].sort((a, b) => Number(b.speed) - Number(a.speed));
  rowsHost.innerHTML = sorted.map((p, k) => {
    const id = `detail-${p.short.toLowerCase().replace(/[^a-z0-9]+/g, '')}`;
    return `<div class="lrow" data-domain="${p.domain}"><div>`
      + `<button class="lbtn l-grid" type="button" aria-expanded="false" aria-controls="${id}">`
      + `<span class="l-rank">${String(k + 1).padStart(2, '0')}</span>`
      + `<span class="l-name"><strong>${esc(p.short)}</strong><small><i>${esc(domainName(p.domain))}</i>${p.community ? ' · Community' : ''}</small><small>${esc(p.status)}</small></span>`
      + `<span class="l-track" aria-hidden="true"><span class="l-line" style="--p:${pos(Number(p.speed)).toFixed(2)};--k:${k}"></span>${p.low ? `<span class="l-range" style="left:${pos(p.low)}%;width:${pos(Number(p.speed))-pos(p.low)}%"></span>` : ''}<span class="l-dot${p.estimate ? ' est' : ''}" style="--p:${pos(Number(p.speed)).toFixed(2)};--k:${k}"></span></span>`
      + `<span class="l-val">${esc(p.label || Number(p.speed).toFixed(2))}<small>×</small>${p.estimate ? '<span class="l-est" aria-label="estimated">est.</span>' : ''}</span></button>`
      + `<div class="ldetail" id="${id}" hidden><div><div class="ldetail-inner"><a class="text-link" href="${repoUrl(p)}">${esc(p.name)} ↗</a><dl><dt>Workload</dt><dd>${esc(p.workload)}</dd><dt>Measured</dt><dd>${esc(p.label || Number(p.speed).toFixed(2))}× · ${esc(p.scope)}${p.estimate ? ' (estimated)' : ''}</dd><dt>Correctness</dt><dd>${esc(p.status)}</dd><dt>Notes</dt><dd>${esc(p.note)}${p.trace ? ` <a class="text-link" href="${p.trace}">Run trace ↗</a>` : ''}</dd></dl></div></div></div>`
      + `</div></div>`;
  }).join('');
  rowsHost.querySelectorAll('.lbtn').forEach(button => button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    const detail = document.getElementById(button.getAttribute('aria-controls'));
    detail.hidden = !open;
    detail.classList.toggle('is-open', open);
  }));

  const choices = [{id:'all', name:'All'}, ...domains];
  filters.innerHTML = choices.map(c => `<button type="button" data-filter="${c.id}" aria-pressed="false" aria-controls="ladder-panel">${esc(c.name)} <small>${c.id === 'all' ? projectData.length : projectData.filter(p => p.domain === c.id).length}</small></button>`).join('');
  let activeFilter = 'all';
  let expanded = false;
  function show(filter) {
    activeFilter = filter;
    filters.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
    more.hidden = filter !== 'all';
    more.textContent = expanded ? 'Show top 6' : `View all ${projectData.length} results`;
    more.setAttribute('aria-expanded', String(expanded));
    let rank = 0;
    rowsHost.querySelectorAll('.lrow').forEach((row, index) => {
      const visible = filter === 'all' ? expanded || index < 6 : row.dataset.domain === filter;
      row.hidden = !visible;
      if (!visible) {
        row.querySelector('.lbtn').setAttribute('aria-expanded', 'false');
        const detail = row.querySelector('.ldetail');
        detail.hidden = true;
        detail.classList.remove('is-open');
      }
      if (visible) row.querySelector('.l-rank').textContent = String(++rank).padStart(2, '0');
    });
    if (reducedMotion.matches) ladder.classList.add('is-in');
    else requestAnimationFrame(() => requestAnimationFrame(() => ladder.classList.add('is-in')));
  }
  filters.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (button) {
      expanded = false;
      show(button.dataset.filter);
    }
  });
  more.addEventListener('click', () => { expanded = !expanded; show(activeFilter); });
  show('all');
})();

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
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
    else {
      const fallback = document.createElement('textarea'); fallback.value = text; fallback.setAttribute('aria-label', 'Submission template'); fallback.style.position = 'fixed'; fallback.style.left = '-9999px'; document.body.append(fallback); fallback.select();
      const copied = document.execCommand('copy'); fallback.remove(); if (!copied) throw new Error('Copy unavailable');
    }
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
