
#include <Arduino.h>

#include "config.h"
#include "mq2_manager.h"

// Initialize MQ-2
void mq2ManagerInit() {

    pinMode(MQ2_DO_PIN, INPUT);

    Serial.println("MQ-2 initialized");
}

// Update MQ-2 reading
void mq2ManagerUpdate(SensorData &data) {

    data.mq2Digital = digitalRead(MQ2_DO_PIN);

    data.gasTriggered =
        (data.mq2Digital == MQ2_ALERT_STATE);

    data.mq2Valid = true;
}
