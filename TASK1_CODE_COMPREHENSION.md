## Project Overview

**ThingsBoard** is an open-source IoT platform (v4.3.0-SNAPSHOT) built with Java 17, Spring Boot, Angular, and PostgreSQL/Cassandra.

---

## 1. Application Module (`application/`)

**Purpose**: Core backend service providing REST APIs, business logic, security, and WebSocket connections.

**Key Classes**:

- **`ThingsboardServerApplication.java`** - Spring Boot entry point
- **`DeviceController.java`** - REST endpoints for device CRUD operations
  - `/api/device/{deviceId}` (GET) - Get device by ID
  - `/api/device` (POST) - Create/update device
  - Role-based security with `@PreAuthorize`
- **`TbDeviceService.java`** - High-level device business logic
- **`DefaultTelemetrySubscriptionService.java`** - WebSocket subscriptions for real-time data

**Data Flow**: `HTTP Request → Controller → Service Layer → DAO Layer → Database`

---

## 2. DAO Module (`dao/`)

**Purpose**: Data access layer providing database abstraction, persistence, and timeseries storage for PostgreSQL/Cassandra.

**Key Classes**:

- **`DeviceServiceImpl.java`** - Device persistence, CRUD operations, validation
- **`BaseTimeseriesService.java`** - Timeseries data handling (telemetry)
  - Save, query, delete operations
  - Supports aggregations (AVG, MIN, MAX, SUM, COUNT)
- **DAO Interfaces**: `DeviceDao`, `TimeseriesDao`, `TimeseriesLatestDao`, `AlarmDao`, etc.
- **Implementations**:
  - SQL: `JpaDeviceDao`, `SqlTimeseriesLatestDao`, `TimescaleTimeseriesDao`
  - NoSQL: `CassandraDeviceDao`, `CassandraBaseTimeseriesDao`

**Data Flow**: `Service → DAO Interface → JPA/Cassandra Implementation → Database`

---

## 3. Transport Module (`transport/`)

**Purpose**: Protocol-specific communication layers for IoT devices (HTTP, MQTT, CoAP, LwM2M, SNMP).

**Key Classes**:

- **`DeviceApiController.java`** (HTTP Transport) - Device endpoints:
  - `/api/v1/{deviceToken}/telemetry` - POST telemetry data
  - `/api/v1/{deviceToken}/attributes` - POST/GET attributes
- **`TransportService`** - Core transport interface
- **Authentication**: Token validation → Session creation → Message forwarding

**Data Flow**: `IoT Device → Protocol Handler → Validation → Queue (Kafka) → Core Platform`

---

## 4. UI-NGX Module (`ui-ngx/`)

**Purpose**: Angular-based frontend for device management, dashboards, and visualization.

**Technology**: Angular, TypeScript, RxJS, Material Design, NgRx

**Key Structure**:

- **`device.service.ts`** - HTTP service for device operations:
  - `getDevice(deviceId)`, `saveDevice(device)`, `deleteDevice(deviceId)`
- **`device-tabs.component.ts`** - Device details page with tabs (info, attributes, telemetry, alarms)
- **Core Services**: `auth.service.ts`, `telemetry.service.ts`, `alarm.service.ts`, `websocket.service.ts`

**Data Flow**: `User Action → Component → HTTP Service → REST API → Backend`
