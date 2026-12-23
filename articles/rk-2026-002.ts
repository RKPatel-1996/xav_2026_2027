import { Article } from "../../lib/types";
import whatISbioinformaticsImg from "./article_images/whatISbioinformatics.webp";
import growthOfGenBankImg from "./article_images/GrowthOfGenBank.webp";
import bioinfoBridgeImg from "./article_images/BioinfoBridge.webp";
import blackBoxSpadesImg from "./article_images/BlackBox_spades.webp";

const article: Article = {
  "id": "RK-2026-002",
  "title": "What is bioinformatics?",
  "date": "2026-12-23",
  "tags": [
    "#Bioinformatics-Introduction",
  ],
  "type": "report",
  "template": "standard",
  "readTime": "10 min",
  "author": {
    "name": "RKPatel-1996"
  },
  "excerpt": "Thoughts on integration of biology and computers, how this two distinct fields are merging into meaningful entity and how a biologist might adjust in the role of in silico biologist :) ",
  content: `
  <section id="introduction">
    <h2>1. Introduction</h2>
    <p>For decades, traditional biology was mostly defined by the study of tangible life. Whether in zoology, botany, or microbiology, the primary tools of the trade were <strong>the field notebook, the scalpel,</strong> and <strong>the microscope</strong>. A biologist’s expertise lay in the observation of morphology, the classification of species, and the careful culture of microorganisms in test tubes and flasks. This "wet lab" approach focused on the physical handling of samples, where data was often qualitative—sketches of leaves, descriptions of animal behavior, or the color changes in a bacterial culture. <strong>The concept of using advanced mathematics or algorithms to understand life was, for a long time, was at best limited in the field.</strong></p>

    <p>The landscape began to shift with the widespread acceptance of biotechnology in the late 20th century. As researchers moved from observing whole organisms to manipulating the molecular machinery of life—DNA, RNA, and proteins—the volume of data generated began to grow exponentially. The sequencing of the first genomes and the development of high-throughput technologies meant that a single experiment could no longer be recorded on a paper spreadsheet. This era marked the inevitable emergence of <strong>bioinformatics</strong>. What began as a niche necessity for organizing protein sequences has blossomed into a central pillar of modern science, driven by projects like the Human Genome Project, which proved that <strong>biology was not just a physical science, but an information science</strong> @landerInitialSequencingAnalysis2001.</p>

    <p>To understand this field, one must deconstruct the term itself. <strong>"Bio"</strong> refers to the biological questions: the study of living systems, evolutionary relationships, and molecular pathways. <strong>"Informatics"</strong> refers to the science of information processing—the use of applied mathematics, computer science, and statistics to store, retrieve, and analyze massive datasets. Bioinformatics is not just a simple merger of two fields, but rather a systematic integration rooted in the fundamentals of both merging subjects @hogewegRootsBioinformaticsTheoretical2011. It is the discipline that allows us to translate the A, C, G, and T of genetic code into meaningful biological insights, turning raw digital data into medical cures and agricultural breakthroughs.</p>

<figure class="science-figure" data-id="fig-whatisbioinformatics">
  <img src="${whatISbioinformaticsImg}" alt="whatISbioinformatics.webp" />
  <figcaption>Bioinformatics integrates biology, computer science, mathematics and statistics to transform biological data into meaningful scientific insights.</figcaption>
</figure>

    <p>Today, this integration is seamless and mandatory. Computers have evolved from simple record-keeping devices into the engines of biological discovery. Modern biology has a substantial portion that is "dry lab," where the terminal is as important as the pipette. This shift has profound implications for the new-age biologist. To maintain knowledge and collaborate globally, researchers must now be fluent in tools that were once the domain of software engineers. Proficiency in Linux is required to navigate the powerful servers where genomic data resides, while languages like <strong>Python</strong> @cockBiopythonFreelyAvailable2009 and <strong>R</strong> @giorgiLanguageEngineBioinformatics2022 have become the <i>lingua franca</i> of the field, allowing biologists to write simple code to automate complex analyses. <strong>Familiarity with databases, web applications, and online services is no longer optional; it is a prerequisite for participating in the global scientific conversation.</strong> This text discusses these changes, exploring how the digitalization of biology is reshaping the skills, tools, and mindset required for the next generation of scientists.</p>
  </section>

  <section id="visualizing-change">
    <h2>2. Visualizing the Shift</h2>
    <p>The transformation from traditional biology to a data-intensive science can be visualized through the changing landscape of data accumulation. The following figure offers a conceptual illustration of the exponential expansion of biological data.</p>

<figure class="science-figure" data-id="fig-growthofgenbank">
  <img src="${growthOfGenBankImg}" alt="GrowthOfGenBank.webp" />
  <figcaption>Growth of traditional GenBank nucleotide sequence data from 1982 to 2024, illustrating the transformation of biology into a data-intensive science. Note the logarithmic scale. Source: NCBI GenBank and WGS Statistics.</figcaption>
</figure>


  </section>

  <section id="dual-nature-of-bioinformatics">
    <h2>3. The Dual Nature of Bioinformatics</h2>
    <p>Bioinformatics can be visualized as a bridge connecting biological questions to computational answers. However, standing on opposite ends of this bridge requires fundamentally different skill sets and mindsets.</p>

<figure class="science-figure" data-id="fig-bioinfobridge">
  <img src="${bioinfoBridgeImg}" alt="BioinfoBridge.webp" />
  <figcaption>Bioinformatics as a collaborative bridge between biological questions and scientific insights, highlighting the complementary roles of biologists and software engineers [Bioinformatician]. Simple problems could be solved using already available softwares but complex problems might require collaboration.</figcaption>
</figure>

    <h3>3.1 The Development Side: Software engineers</h3>
    <p>This side is populated by "pure" bioinformaticians, computational biologists, and software engineers. Their primary product is infrastructure. They are not necessarily the ones discovering a new cancer pathway; rather, they build the tools that allow others to find it.</p>

    <p><strong>The Goal:</strong> To create robust, scalable, and accurate software tools, databases, and algorithms that others can use.</p>
    <p><strong>The Day-to-Day:</strong> Their work involves writing complex code, optimizing algorithms for speed, managing server architecture, ensuring data security, and maintaining cloud infrastructure.</p>


    <h4>3.1.1 The Knowledge Base Required:</h4>
    <p><i>Computer Science Fundamentals:</i> Deep understanding of data structures (graphs, trees, hash maps), algorithms (dynamic programming, machine learning), and software design patterns.</p>
    <p><i>Software Engineering:</i> Version control (Git), continuous integration/deployment (CI/CD), containerization (Docker, Kubernetes), and database management (SQL, NoSQL).</p>
    <p><i>Mathematics &amp; Statistics:</i> Probability theory, linear algebra, and statistical modeling are essential for creating the algorithms that power tools like BLAST or RNA-seq aligners.</p>
    <p><i>Biology (The Context):</i> They need enough biological knowledge to understand the problem they are solving, but they don't need to know how to pipette or design a wet-lab experiment.</p>

    <h3>3.2 The User Side: "Biologists"</h3>
    <p>This side is populated by wet-lab biologists, clinicians, and researchers. Their primary product is biological insight. They use the infrastructure built by the architects to answer specific scientific questions.</p>

    <p><strong>The Goal:</strong> To extract meaning from biological data. They care about what the data says about life, disease, or evolution.</p>
    <p><strong>The Day-to-Day:</strong> Their work involves generating data (sequencing, mass spec), uploading it to servers, running analysis pipelines, visualizing results, and interpreting the biological significance.</p>

    <h4>3.2.1 The Knowledge Base Required:</h4>
    <p><i>Biological Expertise:</i> Deep domain knowledge (e.g., microbiology, immunology) is their superpower. They know why the data matters.</p>
    <p><i>Data Literacy:</i> Understanding file formats (<a href="https://www.ncbi.nlm.nih.gov/genbank/fastaformat/">FASTA</a>, <a href="https://knowledge.illumina.com/software/general/software-general-reference_material-list/000002211">FASTQ</a>, <a href="https://support.illumina.com/help/BS_App_RNASeq_Alignment_OLH_1000000006112/Content/Source/Informatics/BAM-Format.htm">BAM</a>, <a href="https://support.illumina.com/help/BS_App_RNASeq_Alignment_OLH_1000000006112/Content/Source/Informatics/VCF-Format.htm">VCF</a>), experimental design, and statistical significance (<a href="https://en.wikipedia.org/wiki/P-value">p-values</a>, <a href="https://en.wikipedia.org/wiki/False_discovery_rate">FDR</a>).</p>
    <p><i>Practical Computing:</i> Basic command-line navigation (Linux), scripting for automation (Python/R), and familiarity with specific tools (<a href="https://galaxyproject.org">Galaxy</a> @thegalaxycommunityGalaxyPlatformAccessible2024, <a href="https://www.ncbi.nlm.nih.gov">NCBI</a>, <a href="https://genome.ucsc.edu/index.html">UCSC Genome Browser</a>).</p>

    <h3>3.3. The Trap: Losing Yourself in the "Engineer's Domain"</h3>
    <p>One of the most common pitfalls for modern biologists is the feeling that they must become software engineers to be "good" at bioinformatics, which is not quite right. <strong>We all have been using technologies and tools that we do not fully understand, yet we use them and achieve our goals effectively.</strong> For instance, we rely on WhatsApp, Excel, Word, and nearly everything else related to technology. Most of us are just end users for many of these products, and biologists are just that—the end users of technology and tools developed by software engineers. Our focus should be on how to utilize tools as they were intended to be used. The key is to recognize the distinction between being a user of tools and being a builder of tools.</p>

    <h4>3.3.1 How Biologists Get Lost:</h4>
    <p>A microbiologist might spend six months trying to build a custom genome assembler from scratch in C++, or trying to configure a complex Kubernetes cluster to run a simple analysis. This is akin to a biologist trying to build their own microscope before looking at a slide. While educational, it is often an inefficient use of time that distracts from the actual scientific inquiry.</p>

    <h4>3.3.2 The "Imposter Syndrome" Effect:</h4>
    <p>Biologists often feel inadequate because they can't write complex object-oriented code or understand the mathematical proofs behind an algorithm. They forget that their <strong>value lies in interpreting the output, not creating the tool</strong>. If you are judging yourself by the standards of a Google software engineer, you will always feel behind.</p>

    <h3>3.4 The Biologist’s Guide to Focus: "Driver, not Mechanic"</h3>
    <p>A biologist should aim to be an expert user of software. Think about WhatsApp, Telegram, a web browser, or any games you play: you may have no idea how they were built or how they execute their functions, yet you still manage to achieve your goals effectively. You don't need to know how the app was built, but you must know how to use it effectively to achieve your goals. You should understand the tool's purpose, its strengths and weaknesses, and how to interpret its output correctly.</p>

    <h4>3.4.1. Understand the "Black Box" (Input/Output Logic)</h4>
    <p>You don't need to read the source code of a tool like SPAdes @bankevichSPAdesNewGenome2012 (a genome assembler), but you must understand its logic.</p>

<figure class="science-figure" data-id="fig-blackbox-spades">
  <img src="${blackBoxSpadesImg}" alt="BlackBox_spades.webp" />
  <figcaption>Conceptual comparison of genome assembly using high- and low-quality sequencing reads in SPAdes, illustrating how input quality can influence assembly continuity and reliability. Best control biologist has over are the inputs of study and interpretation of outputs, everything beyond that is almost a black box for us..!</figcaption>
</figure>

    <ul>
      <li>What goes in? (Short reads? Long reads? Quality scores?)</li>
      <li>What happens inside? (Conceptually: It builds a de Bruijn graph to connect overlapping sequences.)</li>
      <li>What comes out? (Contigs and scaffolds.)</li>
      <li>Why is this important? If you feed it low-quality data (garbage in), you will get a fragmented assembly (garbage out). <strong>Understanding the mechanism prevents you from trusting bad results.</strong></li>
    </ul>

    <h4>3.4.2. Master the Parameters, Not the Code</h4>
    <p>Every bioinformatics tool comes with a list of adjustable settings (parameters). An engineer sets the defaults; a smart biologist knows when to change them. <strong>Example:</strong> If you are searching for a gene in a closely related species, you might use strict parameters. If you are looking for distant evolutionary cousins, you must relax the stringency. <strong>Knowing which parameters to change requires biological intuition, not coding skill.</strong></p>

    <h4>3.4.3. Know the Limitations</h4>
    <p>This is the most critical skill. Every tool has a blind spot. <strong>Example:</strong> 16S rRNA sequencing is great for identifying bacteria, but it may not always distinguish between very closely related species or strains in certain cases. A pure software engineer might miss this nuance. A biologist must be the one to say, "Maybe the biochemical characteristics and other properties do not match that specific strain or species." @janda16SRRNAGene2007</p>

    <h4>3.4.4. Scripting vs. Software Engineering</h4>
    <p>Biologists should learn scripting (writing short, disposable code to glue tasks together or make a chart) rather than software engineering (building permanent, robust applications).</p>
    <ul>
      <li>Focus on: "How do I take the output of Tool A and format it for Tool B?" or "How do I make a heatmap of this gene expression table?"</li>
      <li>Ignore: "How do I optimize memory allocation?" or "How do I build a GUI?"</li>
    </ul>
  </section>

  <section id="conclusion">
    <h2>4. Conclusion</h2>
    <p>The "New Age Biologist" is a hybrid, but a balanced one. You are a scientist first and a computer user second. Do not feel pressured to master the depths of computer science unless that is where your passion lies. Your role is to bridge the gap—to take the powerful tools built by engineers and apply them to the messy, complex, and beautiful reality of biology. By respecting the tool builders but mastering the tool's application, you remain the master of your scientific domain.</p>
  </section>



`,
};

export default article;
