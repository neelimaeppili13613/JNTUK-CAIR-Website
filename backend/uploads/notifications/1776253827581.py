import cv2
import numpy as np
import time
import winsound
import threading

# ---------------- CAMERA ----------------
cap = cv2.VideoCapture(0)

if not cap.isOpened():
    print("❌ Camera not working")
    exit()

# Fullscreen window
cv2.namedWindow("🔥 PyroSense Cyber UI", cv2.WINDOW_NORMAL)
cv2.setWindowProperty("🔥 PyroSense Cyber UI", cv2.WND_PROP_FULLSCREEN, cv2.WINDOW_FULLSCREEN)

# ---------------- SETTINGS ----------------
alert_active = False
alarm_running = False
prev_time = time.time()
intensity_history = []

print("🔥 CYBER Fire Detection System Started")

# ---------------- ALARM FUNCTION ----------------
def play_alarm():
    global alarm_running
    alarm_running = True
    while alarm_running:
        winsound.Beep(2500, 300)
        winsound.Beep(1800, 300)

# ---------------- LOOP ----------------
while True:
    ret, frame = cap.read()
    if not ret:
        break

    frame = cv2.resize(frame, (900, 550))

    # ---------- BRIGHTNESS BOOST ----------
    frame = cv2.convertScaleAbs(frame, alpha=1.2, beta=20)

    # ---------- FIRE DETECTION ----------
    hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)

    lower_fire = np.array([0, 120, 200])
    upper_fire = np.array([35, 255, 255])

    mask = cv2.inRange(hsv, lower_fire, upper_fire)

    kernel = np.ones((5, 5), np.uint8)
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel)
    mask = cv2.dilate(mask, kernel, iterations=2)

    contours, _ = cv2.findContours(mask, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)

    fire_detected = False
    max_area = 0

    for cnt in contours:
        area = cv2.contourArea(cnt)

        if area > 2000:
            fire_detected = True
            max_area = max(max_area, area)

            x, y, w, h = cv2.boundingRect(cnt)
            cv2.rectangle(frame, (x, y), (x+w, y+h), (0, 140, 255), 2)
            cv2.putText(frame, "FIRE", (x, y-10),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 140, 255), 2)

    # ---------- CONFIDENCE ----------
    confidence = min(max_area / 10000, 1.0)

    # ---------- FPS ----------
    curr_time = time.time()
    fps = int(1 / (curr_time - prev_time))
    prev_time = curr_time

    # ---------- GRAPH ----------
    intensity_history.append(confidence)
    if len(intensity_history) > 100:
        intensity_history.pop(0)

    graph = np.zeros((120, 900, 3), dtype=np.uint8)

    for i in range(1, len(intensity_history)):
        x1 = int((i-1) * (900/100))
        y1 = int(120 - intensity_history[i-1]*100)
        x2 = int(i * (900/100))
        y2 = int(120 - intensity_history[i]*100)

        cv2.line(graph, (x1, y1), (x2, y2), (0, 255, 255), 2)

    cv2.putText(graph, "Fire Intensity", (10, 20),
                cv2.FONT_HERSHEY_SIMPLEX, 0.5, (200,200,200), 1)

    # ---------- STATUS ----------
    status = "SAFE"
    color = (0, 255, 180)

    if fire_detected:
        status = "FIRE"
        color = (0, 80, 255)

        if not alert_active:
            alarm_running = True
            threading.Thread(target=play_alarm, daemon=True).start()
            alert_active = True
    else:
        alert_active = False
        alarm_running = False

    # ---------- DARK CYBER UI ----------
    overlay = frame.copy()

    # Dark layer
    dark = np.zeros_like(frame)
    dark[:] = (15, 15, 20)
    overlay = cv2.addWeighted(frame, 0.85, dark, 0.15, 0)

    # TOP BAR
    cv2.rectangle(overlay, (0, 0), (900, 60), (10, 10, 10), -1)

    # STATUS (Glow)
    cv2.putText(overlay, f"STATUS: {status}", (20, 40),
                cv2.FONT_HERSHEY_SIMPLEX, 0.9, color, 3)
    cv2.putText(overlay, f"STATUS: {status}", (20, 40),
                cv2.FONT_HERSHEY_SIMPLEX, 0.9, (255,255,255), 1)

    # FPS
    cv2.putText(overlay, f"{fps} FPS", (750, 40),
                cv2.FONT_HERSHEY_SIMPLEX, 0.7, (180,180,180), 2)

    # CONFIDENCE BAR
    cv2.rectangle(overlay, (20, 80), (350, 110), (40,40,40), -1)
    cv2.rectangle(overlay, (20, 80),
                  (20 + int(330*confidence), 110), color, -1)

    cv2.putText(overlay, f"CONFIDENCE: {int(confidence*100)}%", (20, 140),
                cv2.FONT_HERSHEY_SIMPLEX, 0.6, (220,220,220), 2)

    # GRAPH
    overlay[430:550, 0:900] = graph

    # ALERT BANNER
    if fire_detected:
        cv2.rectangle(overlay, (0, 350), (900, 430), (0, 0, 255), -1)

        cv2.putText(overlay, "🔥 FIRE ALERT 🔥",
                    (260, 390),
                    cv2.FONT_HERSHEY_DUPLEX, 1.3, (255,255,255), 3)

        cv2.putText(overlay, "TAKE ACTION IMMEDIATELY",
                    (230, 420),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.8, (255,255,255), 2)

    # BORDER GLOW
    cv2.rectangle(overlay, (0,0), (899,549), color, 2)

    # FINAL FRAME
    frame = overlay

    # ---------- DISPLAY ----------
    cv2.imshow("🔥 PyroSense Cyber UI", frame)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

# Cleanup
alarm_running = False
cap.release()
cv2.destroyAllWindows()