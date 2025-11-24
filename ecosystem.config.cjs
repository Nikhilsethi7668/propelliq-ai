module.exports = {
    apps: [
        {
            name: "propelliq-ai",
            script: "npm",
            args: "run serve",
            env: {
                NODE_ENV: "production",
            },
        },
    ],
};
