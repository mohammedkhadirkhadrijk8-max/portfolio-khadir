const projects = [
  {
    "title": "V2X Neural RX",
    "category": "Wireless",
    "description": "Compare three receivers on 92,160 simulated uplink blocks at speeds up to 180 km/h using NVIDIA Sionna and PyTorch.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/v2x-neural-rx",
    "language": "Jupyter Notebook"
  },
  {
    "title": "F1 Race Oracle",
    "category": "Mobility",
    "description": "Run Monte Carlo race simulations and explore qualifying scenarios in a Formula 1 dashboard.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/f1-race-oracle",
    "language": "Python"
  },
  {
    "title": "ADAS Object Detection",
    "category": "Vision",
    "description": "Detect objects in dashcam video with YOLOv8 and tune the confidence threshold in Streamlit.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/ADAS-Object-Detection.-main",
    "language": "Python"
  },
  {
    "title": "Connected Fleet",
    "category": "Mobility",
    "description": "Explore vehicle telemetry and predictive maintenance through a fleet simulator and dashboard.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Connected-Fleet-Telematics-Predictive-Maintenance-Platform",
    "language": "Python"
  },
  {
    "title": "Driving Data Search",
    "category": "Mobility",
    "description": "Search driving data to find scenes of interest for autonomous vehicle research.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Autonomous-Driving-Data-Search",
    "language": "Python"
  },
  {
    "title": "Smart Parking",
    "category": "Mobility",
    "description": "Use computer vision to identify open spaces and guide a vehicle through a parking lot.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Smart-parking-Detection",
    "language": "Python"
  },
  {
    "title": "Face Liveness",
    "category": "Vision",
    "description": "Explore face anti-spoofing and evaluate how a model distinguishes live faces from presentation attacks.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Face-Anti-Spoofing-Liveness-Detection",
    "language": "Python"
  },
  {
    "title": "Voice Memo",
    "category": "Apps",
    "description": "Record and manage voice notes with a React interface and Python backend.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/voice-memo",
    "language": "JavaScript"
  },
  {
    "title": "PathForge AI",
    "category": "Apps",
    "description": "Explore career paths and compare skills against role requirements.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/AI-Powered-Career-Development-Hackathon",
    "language": "Python"
  },
  {
    "title": "Smart Email Assistant",
    "category": "Apps",
    "description": "Explore email workflows with a Python assistant.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/smart-email-assistant",
    "language": "Python"
  },
  {
    "title": "Interactive Earth",
    "category": "Apps",
    "description": "Explore a three-dimensional globe and inspect countries in the browser.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/3D-globe-",
    "language": "HTML"
  },
  {
    "title": "MK Fitness",
    "category": "Apps",
    "description": "Track workouts and routines in a TypeScript fitness app.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/MK-fit-ness-and-wellbeing-",
    "language": "TypeScript"
  },
  {
    "title": "Fraud Detection III",
    "category": "Apps",
    "description": "Explore transaction risk with the UltimateApp dashboard and Python backend.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/fraude-detection-3",
    "language": "CSS"
  },
  {
    "title": "Fraud Detection II",
    "category": "Apps",
    "description": "Inspect fraud indicators with the AdvancedApp interface and its companion backend.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/fraude2-detection",
    "language": "HTML"
  },
  {
    "title": "Report Reader",
    "category": "Apps",
    "description": "A Gemini Vision prototype for exploring text and values in sample blood report images.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/health-analysis-and-monitor-",
    "language": "Python"
  },
  {
    "title": "Docker Portfolio",
    "category": "Apps",
    "description": "Package a static portfolio with Nginx and run it in a Docker container.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/my-first-docker-portfolio",
    "language": "HTML"
  },
  {
    "title": "Personal Portfolio",
    "category": "Apps",
    "description": "Browse the source for this motorsport-inspired site and its searchable project archive.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/portfolio-khadir",
    "language": "HTML"
  },
  {
    "title": "Luxury Car Recommender",
    "category": "Mobility",
    "description": "Enter a budget in Indian rupees and explore matching cars through a Python console.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Luxary-car-purchase-model-",
    "language": "Jupyter Notebook"
  },
  {
    "title": "Sentiment Analyzer",
    "category": "Language",
    "description": "Run sentiment classification using a DistilBERT model fine-tuned on SST-2.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/seniment--analyzer-python",
    "language": "Jupyter Notebook"
  },
  {
    "title": "IMDB with LSTM",
    "category": "Language",
    "description": "Train an LSTM network to classify movie reviews by sentiment.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/LSTM-model-for-IMDB-dataset",
    "language": "Jupyter Notebook"
  },
  {
    "title": "IMDB with RNN",
    "category": "Language",
    "description": "Use a recurrent neural network to predict whether an IMDB review is positive or negative.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/RNN-model-for-reviews-IMDB-feed-back-and-summary-",
    "language": "Jupyter Notebook"
  },
  {
    "title": "IMDB Movie Analysis",
    "category": "Language",
    "description": "Explore movie data, text features and prediction models using IMDB movie metadata.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Regression-models-and-imdb-analysed-",
    "language": "Notebook"
  },
  {
    "title": "Baseline Evaluation",
    "category": "ML",
    "description": "Build a repeatable evaluation pipeline and compare baseline models with scikit-learn.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/01_Baseline_Evaluation_Pipeline.ipynb",
    "language": "Jupyter Notebook"
  },
  {
    "title": "Classification Metrics",
    "category": "ML",
    "description": "Evaluate nearest-neighbor predictions with accuracy, precision, recall and F1.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/accuracy-and-precision-",
    "language": "Jupyter Notebook"
  },
  {
    "title": "Leaky ReLU",
    "category": "ML",
    "description": "Study activation functions in a TensorFlow classifier trained on handwritten digits.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Activation-function-for-leaky-relu",
    "language": "Jupyter Notebook"
  },
  {
    "title": "CIFAR-10 CNN",
    "category": "Vision",
    "description": "Train a convolutional network to recognize ten categories of small color images.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/building-simple-can-model-using-Load-and-preprocess-CIFAR-10-dataset",
    "language": "Jupyter Notebook"
  },
  {
    "title": "CIFAR-10 Transfer Learning",
    "category": "Vision",
    "description": "Adapt a pretrained VGG network to classify CIFAR-10 images.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/CIFAR-10-image-classification-using-transfer-learning.",
    "language": "Jupyter Notebook"
  },
  {
    "title": "Digit Generator",
    "category": "Vision",
    "description": "Train a convolutional GAN on MNIST and inspect the generated handwritten digits.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Deep-Convolutional-Generative-Adversarial-Network-",
    "language": "Jupyter Notebook"
  },
  {
    "title": "Learning Curves",
    "category": "ML",
    "description": "Plot MNIST accuracy over training epochs to examine how learning progresses.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Epochs-accuracy-and-training-",
    "language": "Jupyter Notebook"
  },
  {
    "title": "Histogram Equalization",
    "category": "Vision",
    "description": "Compare grayscale contrast before and after global histogram equalization.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Global-Histogram-equalisation-Gray-scale-",
    "language": "Jupyter Notebook"
  },
  {
    "title": "Batch Normalization",
    "category": "ML",
    "description": "Compare training and validation accuracy on MNIST with batch normalization.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/MNIST-dataset-doing-batch-normalization-and-doing-validation-accuracy-to-it-comparision-BN-NO-BN",
    "language": "Jupyter Notebook"
  },
  {
    "title": "Otsu Thresholding",
    "category": "Vision",
    "description": "Convert a grayscale image to a binary mask using an automatically selected threshold.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Otsu_Binarization-image-grayscaling",
    "language": "Jupyter Notebook"
  },
  {
    "title": "Perceptron",
    "category": "ML",
    "description": "Learn a linear decision boundary from two synthetic classes with NumPy.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/perceptron-code",
    "language": "Jupyter Notebook"
  },
  {
    "title": "XOR from Scratch",
    "category": "ML",
    "description": "Use a small neural network to learn the nonlinear XOR truth table.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/small-synthetic-dataset-XOR-like-",
    "language": "Jupyter Notebook"
  },
  {
    "title": "Sobel and Canny",
    "category": "Vision",
    "description": "Compare gradient maps and detected contours on the same input image.",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Sobel-operation-and-canny-edge-detection-using-any-png-image-",
    "language": "Jupyter Notebook"
  }
];
const forks = [
  {
    "title": "AgentsMesh",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/AgentsMesh"
  },
  {
    "title": "ai-agents-for-beginners",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/ai-agents-for-beginners"
  },
  {
    "title": "Calculator",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Calculator"
  },
  {
    "title": "datasets",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/datasets"
  },
  {
    "title": "F18FlightSimulator-ammojs",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/F18FlightSimulator-ammojs"
  },
  {
    "title": "offenes-leuchten",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/offenes-leuchten"
  },
  {
    "title": "robinhood-portfolio",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/robinhood-portfolio"
  },
  {
    "title": "speech-to-speech",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/speech-to-speech"
  },
  {
    "title": "Text2Video-Zero",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Text2Video-Zero"
  },
  {
    "title": "tfx",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/tfx"
  },
  {
    "title": "Weather-",
    "url": "https://github.com/mohammedkhadirkhadrijk8-max/Weather-"
  }
];
