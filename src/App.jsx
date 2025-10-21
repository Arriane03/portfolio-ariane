import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaPython, FaDocker, FaShieldAlt } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiPostgresql, SiMongodb, SiTensorflow, SiKubernetes, SiGithubactions } from "react-icons/si";

const skillBadge = (icon, name) => (
  <span className="flex items-center space-x-1 bg-gray-800 px-3 py-1 rounded-full text-sm hover:bg-teal-500/20 transition">
    {icon} <span>{name}</span>
  </span>
);

const projectVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const projects = {
  "Développement Web": [
    { title: "Breezy – Réseau social moderne", desc: "Next.js, Node.js, PostgreSQL, Docker, Auth.js, JWT & Google OAuth, gestion des profils, envoi d’emails via Resend." },
    { title: "Task Manager – Application MERN", desc: "API RESTful Node.js/Express/MongoDB/React, Auth sécurisée, CRUD complet, tests et documentation Postman." },
    { title: "Portfolio Web personnel", desc: "Site vitrine professionnel (HTML, CSS, JS), responsive, SEO optimisé, hébergé sur GitHub Pages." },
    { title: "Système d’authentification complet", desc: "Inscription, connexion, reset password, Google OAuth, JWT sécurisé (Node.js, PostgreSQL, Resend)." },
    { title: "Dockerisation d’applications", desc: "Environnements isolés pour Breezy et Task Manager avec Docker Compose, optimisation du déploiement." },
  ],
  "Data & Machine Learning": [
    { title: "Optimisation de tournées (VRP – ADEME)", desc: "Modélisation et résolution du VRP avec contraintes (Python, OR-Tools, PuLP), analyse statistique et étude comparative d’heuristiques." },
    { title: "Pipeline ML & Analyse Data", desc: "Préparation des datasets, modèles ML avec scikit-learn et TensorFlow, visualisation des données avec pandas/NumPy." },
    { title: "Prédiction des ventes", desc: "Création d’un modèle prédictif pour une entreprise e-commerce, optimisation des stocks et recommandations." },
    { title: "Analyse sentimentale", desc: "Analyse de sentiments sur données Twitter pour détection de tendances, visualisation graphique et clustering." },
    { title: "Data Cleaning & ETL", desc: "Construction d’un pipeline ETL pour intégration et nettoyage de données massives (Python, pandas, SQL)."}
  ],
  "Cybersécurité & DevOps": [
    { title: "Audit de sécurité API", desc: "Tests d’intrusion, analyse des vulnérabilités et recommandations pour applications web." },
    { title: "Sécurisation des applications", desc: "Mise en place de JWT, OAuth2, protection XSS/CSRF/SQL Injection." },
    { title: "CI/CD & Déploiement", desc: "Automatisation des pipelines avec GitHub Actions, Docker, Docker Compose et Kubernetes." },
    { title: "Monitoring & Logging", desc: "Mise en place de systèmes de monitoring pour applications web avec alertes et dashboards." }
  ]
};

export default function App() {
  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen font-sans">

      {/* NAVBAR */}
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-teal-400">Teufack Arriane</h1>
        <nav className="space-x-6">
          <a href="#projects" className="hover:text-teal-400 transition">Projets</a>
          <a href="#skills" className="hover:text-teal-400 transition">Compétences</a>
          <a href="#contact" className="hover:text-teal-400 transition">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="text-center py-24 bg-gradient-to-b from-gray-900 to-gray-950">
        <h2 className="text-4xl font-bold mb-4 text-white">Ingénieure Développeuse Full Stack</h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Étudiante en dernière année d'école d'ingénieur, spécialité informatique. Passionnée par le développement web, la data et la cybersécurité, je crée des solutions performantes, sécurisées et optimisées.
        </p>
        <div className="mt-8 space-x-4">
          <a href="#projects" className="bg-teal-500 text-white px-6 py-3 rounded-xl hover:bg-teal-400 transition">Voir mes projets</a>
          <a href="#contact" className="border border-teal-400 px-6 py-3 rounded-xl hover:bg-teal-500/10 transition">Me contacter</a>
        </div>
      </section>

      {/* PROJETS */}
      <section id="projects" className="py-20 px-8 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12 text-teal-400">Mes Projets Informatique</h3>
        
        {Object.keys(projects).map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h4 className="text-2xl font-semibold mb-6 border-b border-teal-500 pb-2">{category}</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects[category].map((proj, i) => (
                <motion.div
                  key={i}
                  className="bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-teal-500/10 transition transform hover:-translate-y-2"
                  variants={projectVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.2 }}
                >
                  <h5 className="text-xl font-semibold mb-2">{proj.title}</h5>
                  <p className="text-gray-400 text-sm">{proj.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </section>

      {/* COMPETENCES */}
      <section id="skills" className="py-20 px-8 bg-gray-900">
        <h3 className="text-3xl font-bold text-center mb-12 text-teal-400">Compétences techniques</h3>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto text-center">

          <div className="space-y-3">
            <h4 className="text-xl font-semibold mb-2">Front-End</h4>
            <div className="flex flex-wrap justify-center gap-2">
              {skillBadge(<FaReact className="text-teal-400" />, "React")}
              {skillBadge(<SiNextdotjs className="text-white" />, "Next.js")}
              {skillBadge(<SiTailwindcss className="text-teal-300" />, "Tailwind CSS")}
              {skillBadge(null, "HTML/CSS/JS")}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xl font-semibold mb-2">Back-End</h4>
            <div className="flex flex-wrap justify-center gap-2">
              {skillBadge(<FaNodeJs className="text-green-400" />, "Node.js")}
              {skillBadge(null, "Express")}
              {skillBadge(<SiPostgresql className="text-blue-400" />, "PostgreSQL")}
              {skillBadge(<SiMongodb className="text-green-600" />, "MongoDB")}
              {skillBadge(null, "REST API")}
              {skillBadge(null, "Auth.js / JWT")}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xl font-semibold mb-2">Data & DevOps</h4>
            <div className="flex flex-wrap justify-center gap-2">
              {skillBadge(<FaPython className="text-yellow-400" />, "Python")}
              {skillBadge(null, "pandas/NumPy")}
              {skillBadge(<SiTensorflow className="text-orange-400" />, "ML & scikit-learn")}
              {skillBadge(<FaDocker className="text-blue-400" />, "Docker")}
              {skillBadge(<SiKubernetes className="text-blue-500" />, "Kubernetes")}
              {skillBadge(<SiGithubactions className="text-purple-400" />, "CI/CD")}
            </div>
          </div>

          <div className="space-y-3 col-span-full">
            <h4 className="text-xl font-semibold mb-2">Cybersécurité</h4>
            <div className="flex flex-wrap justify-center gap-2">
              {skillBadge(<FaShieldAlt className="text-red-400" />, "Audit & Pentesting")}
              {skillBadge(null, "JWT/OAuth2")}
              {skillBadge(null, "Protection XSS/CSRF/SQLi")}
              {skillBadge(null, "Sécurisation API & Apps")}
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-8 text-center">
        <h3 className="text-3xl font-bold mb-6 text-teal-400">Contact</h3>
               <p className="text-gray-400 mb-2">
          Tu veux collaborer ou discuter d’un projet ? Contacte-moi :
        </p>
        <p className="text-gray-300 mb-1">Email : teufackkevine@yahoo.fr</p>
        <p className="text-gray-300">Téléphone : +33 7 58 81 47 54</p>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-8 border-t border-gray-800 text-gray-500 text-sm">
        © {new Date().getFullYear()} Teufack Arriane — Ingénieure Développeuse Full Stack, Data & Cybersécurité
      </footer>
    </div>
  );
}
