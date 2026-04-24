<?php
require_once '../config.php';

try {
    // 1. CLEAR EXISTING DATA
    $pdo->exec("SET FOREIGN_KEY_CHECKS = 0;");
    $pdo->exec("TRUNCATE TABLE projects;");
    $pdo->exec("SET FOREIGN_KEY_CHECKS = 1;");

    // 2. HIGH-FIDELITY PROJECT STREAM
    $projects = [
        [
            'title' => 'NEURAL_OBSIDIAN',
            'description' => 'Advanced LLM quantization engine designed for local deployment on low-compute sovereign nodes. Achieves 90% efficiency.',
            'category' => 'AI_MODELS',
            'link' => '#',
            'tags' => 'PYTORCH,LLAMA-3,QUANTIZATION',
            'image_class' => 'ai1'
        ],
        [
            'title' => 'VOID_SINGULARITY',
            'description' => 'A high-fidelity 3D interface built with Three.js, featuring real-time neural constellation rendering and spatial telemetry.',
            'category' => 'FRONTEND',
            'link' => '#',
            'tags' => 'THREE.JS,GSAP,WEBGL',
            'image_class' => 'sys1'
        ],
        [
            'title' => 'CRYPTO_PULSE',
            'description' => 'Decentralized real-time ledger tracker for blockchain dynamics. Monitored 500+ active nodes for divergence detection.',
            'category' => 'BLOCKCHAIN',
            'link' => '#',
            'tags' => 'SOLIDITY,WEB3.JS,REACT',
            'image_class' => 'bc1'
        ],
        [
            'title' => 'KINETIC_FLOW',
            'description' => 'Fluid dynamics simulation engine optimized for web browsers. Used for visual data representation of complex neural streams.',
            'category' => 'SIMULATION',
            'link' => '#',
            'tags' => 'CANVAS,MATH.JS,GLSL',
            'image_class' => 'sys2'
        ],
        [
            'title' => 'DEEP_SCAN_v2',
            'description' => 'Automated cybersecurity audit tool for identifying SQL injection and CSRF vulnerabilities in distributed web fabrics.',
            'category' => 'CYBER_SEC',
            'link' => '#',
            'tags' => 'PYTHON,BURPSUITE,SHELL',
            'image_class' => 'sec1'
        ],
        [
            'title' => 'OMEGA_CORE_DASHBOARD',
            'description' => 'Enterprise-grade admin panel for monitoring 1,000+ IoT nodes with high-availability gRPC communication protocols.',
            'category' => 'SYSTEMS',
            'link' => '#',
            'tags' => 'GO,DOCKER,GRPC',
            'image_class' => 'sys3'
        ],
        [
            'title' => 'ALPHA_TRANSMITTER',
            'description' => 'Ultra-low latency message broker for high-frequency trading simulations. Optimized for sub-5ms packet relay.',
            'category' => 'BACKEND',
            'link' => '#',
            'tags' => 'REDIS,NODE.JS,KAFKA',
            'image_class' => 'net1'
        ],
        [
            'title' => 'GEN_AI_STUDIO',
            'description' => 'A sovereign interface for fine-tuning Stable Diffusion models on private datasets for high-fidelity asset generation.',
            'category' => 'GENERATIVE_AI',
            'link' => '#',
            'tags' => 'STABLE_DIFFUSION,CUDA',
            'image_class' => 'ai2'
        ]
    ];

    $stmt = $pdo->prepare("INSERT INTO projects (title, description, category, link, tags, image_class) VALUES (?, ?, ?, ?, ?, ?)");
    foreach ($projects as $p) {
        $stmt->execute([$p['title'], $p['description'], $p['category'], $p['link'], $p['tags'], $p['image_class']]);
    }

    echo json_encode(['status' => 'success', 'message' => 'NEURAL_DATABASE_SYNC_COMPLETE', 'nodes_added' => count($projects)]);

} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'SYNC_FAILURE: ' . $e->getMessage()]);
}
?>
