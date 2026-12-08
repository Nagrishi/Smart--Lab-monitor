
#pragma once

#include "sensor_data.h"

// Initialize MQ-2
void mq2ManagerInit();

// Read MQ-2 digital output
void mq2ManagerUpdate(SensorData &data);
