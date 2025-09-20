# Kafka Demo App

A comprehensive real-time messaging application that demonstrates Apache Kafka integration with a modern web stack.

## System Architecture

### 🏗️ **Overall Architecture**
The system follows a microservices architecture with three main components:

1. **Apache Kafka Cluster** (Docker containers)
2. **Node.js Backend API** (Express.js server)
3. **React Frontend** (Vite-powered SPA)

### 📦 **Infrastructure Layer**

**Docker Compose Setup**:
- **Zookeeper**: Manages Kafka cluster coordination
- **Kafka Broker**: Handles message streaming and storage
- **Network**: Isolated Docker network for service communication
- **Ports**: Kafka exposed on `localhost:9092`, Zookeeper on `2181`

### 🔧 **Backend Service**

**Technology Stack**:
- **Express.js**: Web framework for REST API
- **KafkaJS**: Official Kafka client for Node.js
- **CORS**: Cross-origin resource sharing enabled

**Core Components**:

1. **Kafka Producer**:
   - Sends messages to `test-topic`
   - Handles connection retries and error management
   - Automatic reconnection on failures

2. **Kafka Consumer**:
   - Subscribes to `test-topic` from the beginning
   - Runs in consumer group `test-group`
   - Stores consumed messages in memory array
   - Auto-commits message offsets

3. **REST API Endpoints**:
   - `GET /health` - Health check endpoint
   - `POST /send` - Send message to Kafka topic
   - `GET /messages` - Retrieve all consumed messages

**Message Flow**:
```
Client → POST /send → Kafka Producer → Kafka Topic → Kafka Consumer → Memory Storage → GET /messages → Client
```

### 🎨 **Frontend Application**

**Technology Stack**:
- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **Native Fetch API**: HTTP client for backend communication

**Key Features**:

1. **Message Sending Interface**:
   - Input field for message composition
   - Send button with loading states
   - Error handling and user feedback
   - Form validation and disabled states

2. **Real-time Message Display**:
   - Auto-refresh every 2 seconds
   - Manual refresh button
   - Message metadata display (timestamp, topic, partition)
   - Scrollable message container

3. **User Experience**:
   - Responsive design for mobile/desktop
   - Loading indicators during operations
   - Error messages for failed requests
   - Clean, modern UI with gradients and shadows

### 🎨 **Styling System**

**Design Philosophy**:
- **Centered Layout**: Content centered with max-width constraints
- **Modern UI**: Gradient backgrounds, subtle shadows, smooth transitions
- **Responsive Design**: Mobile-first approach with breakpoints
- **Accessibility**: Focus states, proper contrast ratios
- **Component-based**: Modular CSS classes for reusability

**Key Design Elements**:
- Purple gradient header with white text
- Card-based layout for sections
- Hover effects and micro-interactions
- Custom scrollbar styling
- Error state styling with red color scheme

## Prerequisites

- Node.js (v16 or higher)
- Docker and Docker Compose
- npm or yarn

## Quick Start

1. **Start Kafka cluster**:
   ```bash
   docker-compose up -d
   ```

2. **Install dependencies**:
   ```bash
   npm install
   cd client && npm install
   ```

3. **Start the application**:
   ```bash
   npm run dev
   ```

4. **Access the application**:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## 📋 **Development Workflow**

**Package Scripts**:
- `npm start`: Starts backend server
- `npm run dev`: Starts both backend and frontend concurrently
- `npm run client`: Frontend development server only
- `npm run docker:up`: Starts Kafka cluster
- `npm run docker:down`: Stops Kafka cluster

**Development Dependencies**:
- **Nodemon**: Auto-restart server on changes
- **Concurrently**: Run multiple commands simultaneously

## 🔄 **Data Flow Diagram**

```
┌─────────────────┐    HTTP POST     ┌─────────────────┐    Kafka Protocol    ┌─────────────────┐
│   React Client  │ ──────────────→  │  Express Server │ ──────────────────→  │  Kafka Cluster  │
│                 │                  │                 │                      │                 │
│ - Send messages │                  │ - REST API      │                      │ - Message Queue │
│ - Display msgs  │                  │ - Producer      │                      │ - Persistence   │
│ - Auto refresh  │                  │ - Consumer      │                      │ - Partitioning  │
└─────────────────┘                  └─────────────────┘                      └─────────────────┘
         ↑                                     ↑                                        │
         │            HTTP GET                 │                                        │
         └─────────────────────────────────────┘                                        │
                                               │                                        │
                                               │ ←──────────────────────────────────────┘
                                            Consumer
                                           Subscription
```

## API Endpoints

- `GET /health` - Health check endpoint
- `POST /send` - Send message to Kafka topic
- `GET /messages` - Retrieve all consumed messages

## Usage

1. Open the web interface at http://localhost:5173
2. Type a message in the input field
3. Click "Send Message" to publish to Kafka
4. Messages will appear in the list below (auto-refreshes every 2 seconds)

## Docker Commands

```bash
# Start Kafka cluster
docker-compose up -d

# Stop Kafka cluster
docker-compose down

# View logs
docker-compose logs -f
```

## 🔧 **Key Technical Features**

1. **Fault Tolerance**:
   - Kafka consumer auto-reconnection
   - Error boundaries in React components
   - Graceful degradation on API failures

2. **Performance Optimization**:
   - Message batching in Kafka
   - Efficient React re-renders
   - Optimized CSS with hardware acceleration

3. **Scalability Considerations**:
   - Stateless backend design
   - Kafka partitioning support
   - Consumer group scalability

4. **Development Experience**:
   - Hot reload for both frontend and backend
   - Comprehensive error logging
   - Docker containerization for consistency

## Troubleshooting

- Ensure Docker is running before starting Kafka
- Wait a few seconds after starting Kafka before running the app
- Check Docker logs if Kafka connection fails

## Features

- ✅ Real-time message streaming with Kafka
- ✅ Modern React frontend with Vite
- ✅ Express.js REST API backend
- ✅ Docker containerization
- ✅ Auto-reconnection and error handling
- ✅ Responsive, centered UI design
- ✅ Message persistence and retrieval
- ✅ Development workflow optimization
- ✅ Production-ready architecture patterns

This system demonstrates a production-ready pattern for building real-time messaging applications with Kafka, suitable for chat applications, event streaming, or any scenario requiring reliable message delivery and processing.