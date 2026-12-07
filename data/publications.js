// Structured publication list for easy maintenance.
// To add a new paper, simply insert an entry at the top of the appropriate array.

const PUBLICATIONS_DATA = {
  preprints: [
    {
      title: "Residual-Driven Basis and Data Selection for Polynomial Approximation of High-Dimensional Hamilton–Jacobi–Bellman Equation",
      authors: "Y. Huang, D. Kalise and Y. Zhu",
      venue: "Preprint, 2026",
      year: 2026,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2611.22979" }]
    },
    {
      title: "Averaged-Cost Control with Shared Feedback under Model Uncertainty",
      authors: "P. Bettiol, D. Inoue, M. Gómez-Aedo, D. Kalise and Richard B. Vinter",
      venue: "Preprint, 2026",
      year: 2026,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2611.19019" }]
    },
    {
      title: "Mesh-Free Weak-Form Regression for Learning Interaction Kernels from Particle Trajectories",
      authors: "D. Inoue and D. Kalise",
      venue: "Preprint, 2026",
      year: 2026,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2611.18455" }]
    },
    {
      title: "Consensus-Based Optimization of Path-Integral Free Energy for Model Predictive Control",
      authors: "D. Inoue, Y. Huang, and D. Kalise",
      venue: "Preprint, 2026",
      year: 2026,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2611.18208" }]
    },
    {
      title: "Control Strategies for Multi-Species Wasserstein Gradient Flows",
      authors: "D. Kalise, Lucas M. Moschen and G.A. Pavliotis",
      venue: "Preprint, 2026",
      year: 2026,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2609.11422" }]
    },
    {
      title: "Hessian-augmented Supervised Learning for Hamilton-Jacobi-Bellman PDEs",
      authors: "M. Gómez-Aedo, B. Azmi, Y. Huang, D. Kalise and K. Kunisch",
      venue: "Preprint, 2026",
      year: 2026,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2606.23827" }]
    },
    {
      title: "Nonlocal Mean Field Schrödinger Bridge with Learned Interactions",
      authors: "D. Inoue, M. Laurière and D. Kalise",
      venue: "Preprint, 2026",
      year: 2026,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2606.04265" }]
    },
    {
      title: "Feedback Control and Local Convexification of Wasserstein Gradient Flows",
      authors: "D. Kalise, L. Moschen, and G.A. Pavliotis",
      venue: "Preprint, 2026",
      year: 2026,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2603.13588" }]
    },
    {
      title: "Non-Convex Global Optimization as an Optimal Stabilization Problem: Convergence Rates",
      authors: "Y. Huang, D. Kalise, and H. Kouhkouh",
      venue: "Preprint, 2025",
      year: 2025,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2511.11122" }]
    },
    {
      title: "A Total Variation Flow Scheme for Ergodic Mean Field Games",
      authors: "D. Kalise, A. Oliveiro and D. Ruiz-Balet",
      venue: "Preprint, 2024",
      year: 2024,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2411.07331" }]
    },
    {
      title: "Statistical Proper Orthogonal Decomposition for model reduction in feedback control",
      authors: "S. Dolgov, D. Kalise and L. Saluzzi",
      venue: "Preprint, 2023",
      year: 2023,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2311.16332" }]
    }
  ],

  "peer-reviewed": [
    {
      title: "Non-Convex Global Optimization as an Optimal Stabilization Problem: Dynamical Properties",
      authors: "Y. Huang, D. Kalise, and H. Kouhkouh",
      venue: "To appear in SIAM Journal on Control and Optimization",
      year: 2026,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2509.11890" }]
    },
    {
      title: "An Inexact Tensor-Train Primal-Dual Interior-Point Method for Semidefinite Programs",
      authors: "F. Kelbel, S. Dolgov, D. Kalise and A. Russo",
      venue: "To appear in Mathematical Programming Computation",
      year: 2026,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2604.19910" }]
    },
    {
      title: "A Proximal Primal-Dual Approach to Generalized JKO Schemes for Doubly Nonlinear Parabolic Equations",
      authors: "L. Briceño-Arias, J.A. Carrillo, D. Kalise, F.J. Silva and L. Wang",
      venue: "To appear in Discrete and Continuous Dynamical Systems",
      year: 2026,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2507.01958" }]
    },
    {
      title: "Parallel-in-time preconditioning for time-dependent variational mean field games",
      authors: "H. Wolles-Ljósheim, D. Kalise, J.W. Pearson and F.J. Silva",
      venue: "To appear in Journal of Scientific Computing",
      year: 2026,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2412.13371" }]
    },
    {
      title: "A polynomial approximation scheme for nonlinear model reduction by moment matching",
      authors: "C. Doebeli, A. Astolfi, D. Kalise, A. Moreschini, G. Scarciotti, and J. Simard",
      venue: "To appear in SIAM Journal on Scientific Computing",
      year: 2026,
      links: []
    },
    {
      title: "Linearised feedback stabilization of the McKean-Vlasov PDE",
      authors: "D. Kalise, L.M. Moschen and G.A. Pavliotis",
      venue: "SIAM Journal on Control and Optimization 64(5)(2026): 3751–3780",
      year: 2026,
      links: [
        { label: "Journal", url: "https://epubs.siam.org/doi/10.1137/25M1818473" },
        { label: "arXiv", url: "https://arxiv.org/abs/2507.12411" }
      ]
    },
    {
      title: "Time-optimal neural feedback control of nilpotent systems as a binary classification problem",
      authors: "S. Bicego, S. Gue, D. Kalise and N. Villamizar",
      venue: "Communications on Applied Mathematics and Computation, 2026",
      year: 2026,
      links: [
        { label: "Journal", url: "https://link.springer.com/article/10.1007/s42967-026-00619-1#citeas" },
        { label: "arXiv", url: "https://arxiv.org/abs/2503.17581" }
      ]
    },
    {
      title: "Hierarchical clustering and dimensional reduction for optimal control of large-scale agent-based models",
      authors: "A. Monti, F. Diele and D. Kalise",
      venue: "Physica D: Nonlinear Phenomena 497(2026): 135384",
      year: 2026,
      links: [
        { label: "Journal", url: "https://www.sciencedirect.com/science/article/pii/S0167278926002800?via%3Dihub" },
        { label: "arXiv", url: "https://arxiv.org/abs/2507.19644" }
      ]
    },
    {
      title: "Optimal Control for Thin Film Flow on a Flexible Topography",
      authors: "S. Alrashidy, A. Kalogirou, D. Kalise and K. van der Zee",
      venue: "SIAM Journal on Applied Mathematics 86(4)(2026): 1807–1835",
      year: 2026,
      links: [
        { label: "Journal", url: "https://epubs.siam.org/doi/10.1137/25M1752572" },
        { label: "arXiv", url: "https://arxiv.org/abs/2506.15340" }
      ]
    },
    {
      title: "A PDE-constrained Optimization Approach to Optimal Trajectory Planning under Uncertainty via Reflected Schroedinger Bridges",
      authors: "W. Liu and D. Kalise",
      venue: "Proceedings ECC 2026",
      year: 2026,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2511.14355" }]
    },
    {
      title: "Sparse stabilization of mean-field agent dynamics through a three-operator splitting method",
      authors: "G. Albi, D. Kalise, C. Segala, and F. Zivcovich",
      venue: "Proceedings ECC 2026",
      year: 2026,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2511.13455" }]
    },
    {
      title: "Separable Approximations of Optimal Value Functions and Their Representation by Neural Networks",
      authors: "M. Sperl, L. Saluzzi, D. Kalise and L. Grüne",
      venue: "SIAM Journal on Control and Optimization 64(3)(2026): 1099–1126",
      year: 2026,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2502.08559" },
        { label: "Journal", url: "https://epubs.siam.org/doi/10.1137/25M173346X" }
      ]
    },
    {
      title: "Fast and robust consensus-based optimization via optimal feedback control",
      authors: "Y. Huang, M. Herty, D. Kalise and N. Kantas",
      venue: "SIAM Journal on Scientific Computing 48(1)(2026): A74–A102",
      year: 2026,
      links: [
        { label: "Journal", url: "https://epubs.siam.org/doi/10.1137/24M170644X?journalCode=sjoce3" },
        { label: "arXiv", url: "https://arxiv.org/abs/2411.03051" }
      ]
    },
    {
      title: "Collisionless and Decentralized Formation Control for Strings",
      authors: "Y.-P. Choi, D. Kalise and A. Peters",
      venue: "Networks & Heterogeneous Media 20(3)(2025): 844–867",
      year: 2025,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2102.13621" },
        { label: "Journal", url: "https://www.aimspress.com/article/doi/10.3934/nhm.2025036" }
      ]
    },
    {
      title: "A multiscale Consensus-Based algorithm for multi-level optimization",
      authors: "M. Herty, Y. Huang, D. Kalise and H. Kouhkouh",
      venue: "Mathematical Models and Methods in Applied Sciences 35(10)(2025): 2207–2243",
      year: 2025,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2407.09257" },
        { label: "Journal", url: "https://www.worldscientific.com/doi/10.1142/S021820252550037X" }
      ]
    },
    {
      title: "A Spectral Approach to Optimal Control of the Fokker-Planck Equation",
      authors: "D. Kalise, L. Moschen, G.A. Pavliotis and U. Vaes",
      venue: "IEEE Control Systems Letters, vol. 9, pp. 504–509, 2025",
      year: 2025,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2503.15125" },
        { label: "Journal", url: "https://ieeexplore.ieee.org/document/11015582" }
      ]
    },
    {
      title: "Control of high-dimensional collective dynamics by deep neural feedback laws and kinetic modelling",
      authors: "G. Albi, S. Bicego and D. Kalise",
      venue: "Journal of Computational Physics 539(2025): 114229",
      year: 2025,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2404.02825" },
        { label: "Journal", url: "https://www.sciencedirect.com/science/article/pii/S0021999125005121" }
      ]
    },
    {
      title: "Computation and Control of Unstable Steady States for Mean Field Multiagent Systems",
      authors: "S. Bicego, D. Kalise and G.A. Pavliotis",
      venue: "Proceedings of the Royal Society A 481: 20240476, 2025",
      year: 2025,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2406.11725" },
        { label: "Journal", url: "https://royalsocietypublishing.org/doi/10.1098/rspa.2024.0476" }
      ]
    },
    {
      title: "Data/moment-driven approaches for fast predictive control of collective dynamics",
      authors: "G. Albi, S. Bicego, M. Herty, Y. Huang, D. Kalise and C. Segala",
      venue: "Model Predictive Control, Vol. 31 in Dynamic Modeling and Econometrics in Economics and Finance Series, Springer: 29–54, 2025",
      year: 2025,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2402.15611" },
        { label: "Book", url: "https://link.springer.com/chapter/10.1007/978-3-031-85256-5_2" }
      ]
    },
    {
      title: "Multi-level Optimal Control with Neural Surrogate Models",
      authors: "D. Kalise, E. Loayza-Romero, K.A. Morris and Z. Zhong",
      venue: "IFAC-PapersOnLine 58(17)(2024): 292–297",
      year: 2024,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2402.07763" },
        { label: "Journal", url: "https://www.sciencedirect.com/science/article/pii/S2405896324019396" }
      ]
    },
    {
      title: "Separable approximations of optimal value functions under a decaying sensitivity assumption",
      authors: "L. Grüne, D. Kalise, L. Saluzzi and M. Sperl",
      venue: "2023 62nd IEEE Conference on Decision and Control (CDC)",
      year: 2023,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2304.06379" },
        { label: "Journal", url: "https://ieeexplore.ieee.org/document/10383497" }
      ]
    },
    {
      title: "Data-driven Tensor Train Gradient Cross Approximation for Hamilton-Jacobi-Bellman Equations",
      authors: "S. Dolgov, D. Kalise and L. Saluzzi",
      venue: "SIAM Journal on Scientific Computing 45(5)(2023): A2153–A2184",
      year: 2023,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2205.05109?context=cs" },
        { label: "Journal", url: "https://epubs.siam.org/doi/10.1137/22M1498401" }
      ]
    },
    {
      title: "Minimising emissions from flights through realistic wind fields with varying aircraft weights",
      authors: "D. Kalise, N.K. Nichols, D.I.A. Poll, C.A. Wells and P.D. Williams",
      venue: "Transportation Research Part D 117(2023): 103660",
      year: 2023,
      links: [{ label: "Journal (OA)", url: "https://www.sciencedirect.com/science/article/pii/S1361920923000573" }]
    },
    {
      title: "Consensus based optimization via jump-diffusion stochastic differential equations",
      authors: "D. Kalise, A. Sharma and M.V. Tretyakov",
      venue: "Mathematical Models and Methods in Applied Sciences 33(2)(2023): 289–339",
      year: 2023,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2205.04880" },
        { label: "Journal", url: "https://www.worldscientific.com/doi/10.1142/S0218202523500082" }
      ]
    },
    {
      title: "State-dependent Riccati equation feedback stabilization for nonlinear PDEs",
      authors: "A. Alla, D. Kalise and V. Simoncini",
      venue: "Advances in Computational Mathematics 49(2023): 9",
      year: 2023,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2106.07163" },
        { label: "Journal (OA)", url: "https://link.springer.com/article/10.1007/s10444-022-09998-4" }
      ]
    },
    {
      title: "Biologically inspired herding of animal groups by robots",
      authors: "A.J. King, S.J. Portugal, D. Strömbom, R.P. Mann, J. Carrillo, D. Kalise, G. de Croon, H. Barnett, P. Scerri, R. Gross, D. Chadwick, M. Papadopoulou",
      venue: "Methods in Ecology and Evolution, 1–9 (2023)",
      year: 2023,
      links: [{ label: "Journal (OA)", url: "https://besjournals.onlinelibrary.wiley.com/doi/full/10.1111/2041-210X.14049" }]
    },
    {
      title: "The role of airspeed variability in fixed-time, fuel-optimal trajectory planning",
      authors: "D. Kalise, N.K. Nichols, D.I.A. Poll, C.A. Wells and P.D. Williams",
      venue: "Optimization and Engineering (2023)",
      year: 2023,
      links: [{ label: "Journal (OA)", url: "https://link.springer.com/article/10.1007/s11081-022-09720-9" }]
    },
    {
      title: "Optimizing semilinear representations for State-dependent Riccati Equation-based feedback control",
      authors: "S. Dolgov, D. Kalise and L. Saluzzi",
      venue: "IFAC-PapersOnLine 55(30)(2022): 510–515",
      year: 2022,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2202.11801" },
        { label: "Journal", url: "https://www.sciencedirect.com/science/article/pii/S2405896322027379" }
      ]
    },
    {
      title: "Data-driven initialization of deep learning solvers for Hamilton-Jacobi PDEs",
      authors: "A. Borovykh, D. Kalise, A. Laignelet and P. Parpas",
      venue: "IFAC-PapersOnLine 55(30)(2022): 168–173",
      year: 2022,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2207.09299" },
        { label: "Journal", url: "https://www.sciencedirect.com/science/article/pii/S2405896322026805" }
      ]
    },
    {
      title: "Supervised learning for kinetic consensus control",
      authors: "G. Albi, S. Bicego and D. Kalise",
      venue: "IFAC-PapersOnLine 55(30)(2022): 103–108",
      year: 2022,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2207.09171" },
        { label: "Journal", url: "https://www.sciencedirect.com/science/article/pii/S2405896322026647" }
      ]
    },
    {
      title: "Moment-driven predictive control for mean-field collective dynamics",
      authors: "G. Albi, M. Herty, D. Kalise and C. Segala",
      venue: "SIAM Journal on Control and Optimization 60(2)(2022): 814–841",
      year: 2022,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2101.01970" },
        { label: "Journal", url: "https://epubs.siam.org/doi/10.1137/21M1391559" }
      ]
    },
    {
      title: "Controlling swarms towards flocks and mills",
      authors: "J.A. Carrillo, D. Kalise, F. Rossi and E. Trélat",
      venue: "SIAM Journal on Control and Optimization 60(3)(2022): 1863–1891",
      year: 2022,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2103.07304" },
        { label: "Journal", url: "https://epubs.siam.org/doi/10.1137/21M1404314" }
      ]
    },
    {
      title: "Optimal Actuator Design for the Euler-Bernoulli Vibration Model Based on LQR Performance and Shape Calculus",
      authors: "M.S. Edalatzadeh, D. Kalise, K.A. Morris and K. Sturm",
      venue: "IEEE Control Systems Letters 6(2022): 1334–1339",
      year: 2022,
      links: [
        { label: "arXiv", url: "https://arxiv.org/pdf/1903.07572" },
        { label: "Journal", url: "https://ieeexplore.ieee.org/document/9467048" }
      ]
    },
    {
      title: "Gradient-augmented Supervised Learning of Optimal Feedback Laws Using State-dependent Riccati Equations",
      authors: "G. Albi, S. Bicego and D. Kalise",
      venue: "IEEE Control Systems Letters 6(2022): 836–841",
      year: 2022,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2103.04091" },
        { label: "Journal", url: "https://ieeexplore.ieee.org/document/9447009" }
      ]
    },
    {
      title: "Using mobility data in the design of optimal lockdown strategies for the COVID-19 pandemic",
      authors: "R. Dutta, S.N. Gomes, D. Kalise and L. Pacchiardi",
      venue: "PLoS Computational Biology 17(8): e1009236, 2021",
      year: 2021,
      links: [{ label: "Journal (OA)", url: "https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1009236" }]
    },
    {
      title: "Tensor Decomposition Methods for High-dimensional Hamilton-Jacobi-Bellman Equations",
      authors: "S. Dolgov, D. Kalise and K. Kunisch",
      venue: "SIAM Journal on Scientific Computing 43(3)(2021): A1625–A1650",
      year: 2021,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1908.01533" },
        { label: "Journal", url: "https://epubs.siam.org/doi/10.1137/19M1305136" }
      ]
    },
    {
      title: "Optimal Feedback Law Recovery by Gradient-Augmented Sparse Polynomial Regression",
      authors: "B. Azmi, D. Kalise and K. Kunisch",
      venue: "Journal of Machine Learning Research 22(48)(2021): 1–32",
      year: 2021,
      links: [{ label: "Journal (OA)", url: "https://www.jmlr.org/papers/volume22/20-755/20-755.pdf" }]
    },
    {
      title: "Reducing transatlantic flight emissions by fuel-optimised routing",
      authors: "D. Kalise, N. Nichols, I. Poll, C.A. Wells and P.D. Williams",
      venue: "Environmental Research Letters 16: 025002, 2021",
      year: 2021,
      links: [{ label: "Journal (OA)", url: "https://iopscience.iop.org/article/10.1088/1748-9326/abce82" }]
    },
    {
      title: "Sparse and switching infinite horizon optimal control with mixed-norm penalizations",
      authors: "D. Kalise, K. Kunisch and Z. Rao",
      venue: "ESAIM: Control, Optimisation and Calculus of Variations 26(61)(2020)",
      year: 2020,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1808.10659" },
        { label: "Journal", url: "https://www.esaim-cocv.org/articles/cocv/abs/2020/01/cocv180123/cocv180123.html" }
      ]
    },
    {
      title: "Robust feedback control of nonlinear PDEs by polynomial approximation of Hamilton-Jacobi-Isaacs equations",
      authors: "D. Kalise, K. Kunisch and S. Kundu",
      venue: "SIAM Journal on Applied Dynamical Systems 19(2)(2020): 1496–1524",
      year: 2020,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1905.06276" },
        { label: "Journal", url: "https://epubs.siam.org/doi/10.1137/19M1262139" }
      ]
    },
    {
      title: "A collisionless singular Cucker-Smale model with decentralized forcing and applications to formation control for UAVs",
      authors: "Y.-P. Choi, D. Kalise, A. Peters and J. Peszek",
      venue: "SIAM Journal on Applied Dynamical Systems 18(4)(2019): 1954–1981",
      year: 2019,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1807.05177" },
        { label: "Journal", url: "https://epubs.siam.org/doi/10.1137/19M1241799" }
      ]
    },
    {
      title: "On the implementation of a primal-dual algorithm for second order time-dependent mean field games with local couplings",
      authors: "L. Briceño-Arias, D. Kalise, Z. Kobeisi, M. Laurière, A. Mateos-González and F.J. Silva",
      venue: "ESAIM: Proceedings and Surveys 65(2019): 330–348",
      year: 2019,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1802.07902" },
        { label: "Journal", url: "https://www.esaim-proc.org/articles/proc/abs/2019/01/proc196514/proc196514.html" }
      ]
    },
    {
      title: "Optimal actuator design based on shape calculus",
      authors: "D. Kalise, K. Kunisch and K. Sturm",
      venue: "Mathematical Models and Methods in Applied Sciences 28(13)(2018): 2667–2717",
      year: 2018,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1711.01183" },
        { label: "Journal", url: "https://www.worldscientific.com/doi/10.1142/S0218202518500586" }
      ]
    },
    {
      title: "Optimal consensus control of the Cucker-Smale model",
      authors: "J.A. Carrillo, M. Bongini, D. Kalise and R. Bailo",
      venue: "IFAC-PapersOnLine 51(3)(2018): 1–6",
      year: 2018,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1802.01529" },
        { label: "Journal", url: "https://www.sciencedirect.com/science/article/pii/S2405896318309972" }
      ]
    },
    {
      title: "Suboptimal stabilization of agent-based dynamics through nonlinear feedback control synthesis",
      authors: "M. Herty and D. Kalise",
      venue: "2018 IEEE 14th International Conference on Control and Automation (ICCA), 556–561, 2018",
      year: 2018,
      links: [
        { label: "Preprint", url: "https://spiral.imperial.ac.uk/handle/10044/1/63007" },
        { label: "Journal", url: "https://ieeexplore.ieee.org/abstract/document/8444303" }
      ]
    },
    {
      title: "Proximal methods for stationary Mean Field Games with local couplings",
      authors: "L. Briceño-Arias, D. Kalise, and F.J. Silva",
      venue: "SIAM Journal on Control and Optimization 56(2)(2018): 801–836",
      year: 2018,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1608.07701" },
        { label: "Journal", url: "https://epubs.siam.org/doi/10.1137/16M1095615?mobileUi=0" }
      ]
    },
    {
      title: "Polynomial approximation of high-dimensional Hamilton-Jacobi-Bellman equations and applications to feedback control of semilinear parabolic PDEs",
      authors: "D. Kalise and K. Kunisch",
      venue: "SIAM Journal on Scientific Computing 40(2)(2018): A629–A652",
      year: 2018,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1702.04400" },
        { label: "Journal", url: "https://epubs.siam.org/doi/10.1137/17M1116635" }
      ]
    },
    {
      title: "(Sub)Optimal feedback control of mean-field multi-population dynamics: a Boltzmann-Bellman approach",
      authors: "G. Albi and D. Kalise",
      venue: "IFAC-PapersOnLine 51(3)(2018): 86–91",
      year: 2018,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1803.00301" },
        { label: "Journal", url: "https://www.sciencedirect.com/science/article/pii/S2405896318303100" }
      ]
    },
    {
      title: "Mean field control hierarchy",
      authors: "G. Albi, Y.-P. Choi, M. Fornasier and D. Kalise",
      venue: "Applied Mathematics & Optimization 76(1)(2017): 93–135",
      year: 2017,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1608.01728" },
        { label: "Journal", url: "https://link.springer.com/article/10.1007/s00245-017-9429-x" }
      ]
    },
    {
      title: "Infinite horizon sparse optimal control",
      authors: "D. Kalise, K. Kunisch, and Z. Rao",
      venue: "Journal of Optimization Theory and Applications 172(2)(2017): 481–517",
      year: 2017,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1602.08931" },
        { label: "Journal", url: "https://link.springer.com/article/10.1007/s10957-016-1016-9" }
      ]
    },
    {
      title: "A Boltzmann approach to mean-field sparse feedback control",
      authors: "G. Albi, M. Fornasier and D. Kalise",
      venue: "IFAC-PapersOnLine 50(1)(2017): 2898–2903",
      year: 2017,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1611.03988" },
        { label: "Journal", url: "https://www.sciencedirect.com/science/article/pii/S2405896317310327" }
      ]
    },
    {
      title: "Invisible control of self-organizing agents leaving unknown environments",
      authors: "G. Albi, M. Bongini, E. Cristiani, and D. Kalise",
      venue: "SIAM Journal on Applied Mathematics 76(4)(2016): 1683–1710",
      year: 2016,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1504.04064" },
        { label: "Journal", url: "https://epubs.siam.org/doi/10.1137/15M1017016?mobileUi=0" }
      ]
    },
    {
      title: "Local minimization algorithms for dynamic programming equations",
      authors: "D. Kalise, A. Kröner, and K. Kunisch",
      venue: "SIAM Journal on Scientific Computing 38(3)(2016): A1587–A1615",
      year: 2016,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/1502.07193" },
        { label: "Journal", url: "https://epubs.siam.org/doi/pdf/10.1137/15M1010269" }
      ]
    },
    {
      title: "Smoothened quasi-time-optimal control for the torsional torque in a two-mass system",
      authors: "E. Fuentes, D. Kalise, and R. Kennel",
      venue: "IEEE Transactions on Industrial Electronics 63(6)(2016): 3954–3963",
      year: 2016,
      links: [
        { label: "Preprint", url: "http://www.ricam.oeaw.ac.at/files/reports/15/rep15-01.pdf" },
        { label: "Journal", url: "https://ieeexplore.ieee.org/document/7386619" }
      ]
    },
    {
      title: "HJB-POD feedback synthesis approach for the wave equation",
      authors: "A. Alla, D. Kalise and M. Falcone",
      venue: "Bulletin of the Brazilian Mathematical Society 47(1)(2016): 51–64",
      year: 2016,
      links: [{ label: "PDF", url: "http://www.ricam.oeaw.ac.at/files/reports/15/rep15-08.pdf" }]
    },
    {
      title: "Reduced-order LQG control of a Timoshenko beam model",
      authors: "P. Braun, E. Hernández and D. Kalise",
      venue: "Bulletin of the Brazilian Mathematical Society 47(1)(2016): 143–155",
      year: 2016,
      links: [{ label: "PDF", url: "http://www.ricam.oeaw.ac.at/files/reports/15/rep15-08.pdf" }]
    },
    {
      title: "Value iteration convergence of ε-monotone schemes for stationary Hamilton-Jacobi equation",
      authors: "O. Bokanowski, M. Falcone, R. Ferretti, L. Grüne, D. Kalise and H. Zidani",
      venue: "Discrete and Continuous Dynamical Systems – Series A 35(9)(2015): 4041–4070",
      year: 2015,
      links: [{ label: "PDF", url: "http://www.ricam.oeaw.ac.at/files/reports/14/rep14-13.pdf" }]
    },
    {
      title: "(Un)conditional consensus emergence under perturbed and decentralized feedback controls",
      authors: "M. Bongini, M. Fornasier and D. Kalise",
      venue: "Discrete and Continuous Dynamical Systems – Series A 35(9)(2015): 4071–4094",
      year: 2015,
      links: [{ label: "PDF", url: "http://www-m15.ma.tum.de/foswiki/pub/M15/Allgemeines/PublicationsEN/bongini_fornasier_kalise_submitted.pdf" }]
    },
    {
      title: "An efficient policy iteration algorithm for the solution of dynamic programming equations",
      authors: "A. Alla, M. Falcone and D. Kalise",
      venue: "SIAM Journal on Scientific Computing 37(1)(2015): 181–200",
      year: 2015,
      links: [{ label: "arXiv", url: "http://arxiv.org/abs/1308.2087" }]
    },
    {
      title: "An accelerated value/policy iteration scheme for optimal control problems and games",
      authors: "A. Alla, M. Falcone and D. Kalise",
      venue: "Numerical Mathematics and Advanced Applications – ENUMATH 2013, LNCSE 103(2015): 489–497",
      year: 2015,
      links: [{ label: "PDF", url: "https://people.ricam.oeaw.ac.at/d.kalise/files/AFK_Enumath.pdf" }]
    },
    {
      title: "Cascade-free predictive speed control for electrical drives",
      authors: "E. Fuentes, D. Kalise, R.M. Kennel and J. Rodríguez",
      venue: "IEEE Transactions on Industrial Electronics 61(5)(2014): 2176–2184",
      year: 2014,
      links: [{ label: "Journal", url: "http://ieeexplore.ieee.org/xpl/login.jsp?tp=&arnumber=6553101" }]
    },
    {
      title: "A high-order semi-Lagrangian/finite volume scheme for Hamilton-Jacobi-Bellman-Isaacs equations",
      authors: "M. Falcone and D. Kalise",
      venue: "System Modeling and Optimization, Springer, 105–117 (2014)",
      year: 2014,
      links: [{ label: "PDF", url: "https://people.ricam.oeaw.ac.at/d.kalise/files/FK.pdf" }]
    },
    {
      title: "A semi-Lagrangian scheme for Lp-penalized minimum time problems",
      authors: "M. Falcone, D. Kalise and A. Kröner",
      venue: "Proceedings of the 21st International Symposium on Mathematical Theory of Networks and Systems, 1798–1803 (2014)",
      year: 2014,
      links: [{ label: "PDF", url: "https://people.ricam.oeaw.ac.at/d.kalise/files/Falcone_Kalise_Kroener_2014.pdf" }]
    },
    {
      title: "Reduced-order minimum time control of advection-reaction-diffusion systems via dynamic programming",
      authors: "D. Kalise and A. Kröner",
      venue: "Proceedings of the 21st International Symposium on Mathematical Theory of Networks and Systems, 1196–1202 (2014)",
      year: 2014,
      links: [{ label: "PDF", url: "https://people.ricam.oeaw.ac.at/d.kalise/files/Kalise_Kroener_2014.pdf" }]
    },
    {
      title: "A WENO-TVD finite volume scheme for the approximation of atmospheric phenomena",
      authors: "D. Kalise",
      venue: "Hyperbolic Problems: Theory, Numerics, Applications, AIMS Series on Applied Mathematics 8(2014): 717–724",
      year: 2014,
      links: [{ label: "PDF", url: "https://people.ricam.oeaw.ac.at/d.kalise/files/hyp20122.pdf" }]
    },
    {
      title: "An accelerated policy iteration algorithm for the solution of dynamic programming equations",
      authors: "A. Alla, M. Falcone and D. Kalise",
      venue: "PAMM 13(1)(2013): 467–468",
      year: 2013,
      links: [{ label: "Journal", url: "http://onlinelibrary.wiley.com/doi/10.1002/pamm.201310226/abstract" }]
    },
    {
      title: "Modeling and numerical approximation of a 2.5D set of equations for mesoscale atmospheric processes",
      authors: "D. Kalise and I. Lie",
      venue: "Journal of Computational Physics 231(2012): 7274–7298",
      year: 2012,
      links: [{ label: "PDF", url: "https://people.ricam.oeaw.ac.at/d.kalise/files/kl2012.pdf" }]
    },
    {
      title: "A locking-free scheme for the LQR control of a Timoshenko beam",
      authors: "E. Hernández, D. Kalise and E. Otárola",
      venue: "Journal of Computational and Applied Mathematics 235(5)(2011): 1383–1393",
      year: 2011,
      links: [{ label: "PDF", url: "https://people.ricam.oeaw.ac.at/d.kalise/files/HKO2.pdf" }]
    },
    {
      title: "Numerical approximation of the LQR problem in a strongly damped wave equation",
      authors: "E. Hernández, D. Kalise and E. Otárola",
      venue: "Computational Optimization and Applications 47(1)(2010): 161–178",
      year: 2010,
      links: [{ label: "PDF", url: "https://people.ricam.oeaw.ac.at/d.kalise/files/HKO.pdf" }]
    },
    {
      title: "General requirement for harvesting antennae at Ca2+ and H+ sinks",
      authors: "F. Barros, D. Kalise and C. Martínez",
      venue: "Frontiers in Neuroenergetics (2010): 2–27",
      year: 2010,
      links: [{ label: "PDF", url: "http://www.ncbi.nlm.nih.gov/pmc/articles/PMC2944668/" }]
    },
    {
      title: "Current Sheet Thickness in the Plasma Focus Snowplow Model",
      authors: "J. Fernández, E. Hernández, D. Kalise, V. Muñoz, D. Pasten and M. Zambra",
      venue: "Journal of Plasma and Fusion Research Series 8(2009): 879–882",
      year: 2009,
      links: [{ label: "PDF", url: "https://people.ricam.oeaw.ac.at/d.kalise/files/plasma.pdf" }]
    }
  ],

  other: [
    {
      title: "Computation and Control of Unstable Steady States for Mean Field Multiagent Systems",
      authors: "D. Kalise",
      venue: "In High-Dimensional Control Problems and Mean-Field Equations with Applications in Machine Learning, Oberwolfach Report 56/2024",
      year: 2024,
      links: []
    },
    {
      title: "Convex Optimisation Methods for Variational Mean Field Games",
      authors: "D. Kalise",
      venue: "In Control Methods in Hyperbolic PDEs, Oberwolfach Report 52/2023",
      year: 2023,
      links: []
    },
    {
      title: "Supervised learning for optimal feedback laws",
      authors: "D. Kalise",
      venue: "In Analysis of Data-driven Optimal Control, Oberwolfach Reports 18(2)(2021): 1209–1257",
      year: 2021,
      links: [{ label: "Journal", url: "https://publications.mfo.de/handle/mfo/3867" }]
    },
    {
      title: "Featured Book Review: Crowds in equations: an introduction to the microscopic modeling of crowds",
      authors: "D. Kalise",
      venue: "SIAM Review 62(3)(2020): 729–731",
      year: 2020,
      links: [{ label: "Journal", url: "https://epubs.siam.org/doi/abs/10.1137/20N975087?journalCode=siread" }]
    },
    {
      title: "Multiscale optimal control of collective behavior phenomena",
      authors: "D. Kalise",
      venue: "In Challenges in Optimal Control of Nonlinear PDE Systems, Oberwolfach Reports 15(2018): 941–1020",
      year: 2018,
      links: [{ label: "Journal", url: "https://publications.mfo.de/handle/mfo/3638" }]
    },
    {
      title: "A numerical study of a WENO-TVD finite volume scheme for the numerical simulation of atmospheric advective and convective phenomena",
      authors: "D. Kalise",
      venue: "Preprint, 2011",
      year: 2011,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/1111.1712" }]
    },
    {
      title: "High-order finite volume schemes for layered atmospheric models",
      authors: "D. Kalise, I. Lie, and E.F. Toro",
      venue: "Preprint, 2011",
      year: 2011,
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/1110.6834" }]
    }
  ],

  books: [
    {
      title: "Optimization and Control for Partial Differential Equations: Uncertainty quantification, open and closed-loop control, and shape optimization",
      authors: "M. Heinkenschloss, R. Herzog, D. Kalise, G. Stadler and E. Trélat (eds.)",
      venue: "Vol. 29, De Gruyter – Radon Series on Computational and Applied Mathematics, 2022",
      year: 2022,
      links: []
    },
    {
      title: "Hamilton-Jacobi-Bellman Equations: Numerical Methods and Applications in Optimal Control",
      authors: "D. Kalise, K. Kunisch and Z. Rao (eds.)",
      venue: "Vol. 21, De Gruyter – Radon Series on Computational and Applied Mathematics, 2018",
      year: 2018,
      links: []
    },
    {
      title: "Novel Directions in Optimization, Control and Games with Applications",
      authors: "M.S. Aronna, D. Kalise, and D. Tonon (eds.)",
      venue: "Lecture Notes in Mathematics, Springer, 2017",
      year: 2017,
      links: []
    }
  ],

  monographs: [
    {
      title: "High-resolution schemes for the approximation of atmospheric phenomena",
      authors: "D. Kalise",
      venue: "Ph.D. Thesis, University of Bergen, 163 pp. (2012)",
      year: 2012,
      links: [{ label: "PDF", url: "https://people.ricam.oeaw.ac.at/d.kalise/files/tesis_dkalise_lres.pdf" }]
    },
    {
      title: "Modelamiento y control activo de vibraciones en estructuras delgadas (in Spanish)",
      authors: "D. Kalise",
      venue: "Civil Mathematical Engineering Thesis, UTFSM (Chile), 89 pp. (2008)",
      year: 2008,
      links: [{ label: "PDF", url: "https://people.ricam.oeaw.ac.at/d.kalise/files/master_thesis_dk.pdf" }]
    }
  ]
};
