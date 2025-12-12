import cv2
import mediapipe as mp
import sys
import json
import os

def extract_pose_keypoints(image_path):
    if not os.path.exists(image_path):
        raise FileNotFoundError(f"Image file not found: {image_path}")
    
    mp_pose = mp.solutions.pose
    mp_drawing = mp.solutions.drawing_utils
    
    image = cv2.imread(image_path)
    if image is None:
        raise ValueError(f"Could not load image: {image_path}")
    
    image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    
    with mp_pose.Pose(
        static_image_mode=True,
        model_complexity=2,
        enable_segmentation=False,
        min_detection_confidence=0.5) as pose:
        
        results = pose.process(image_rgb)
        
        if results.pose_landmarks:
            keypoints = []
            for idx, landmark in enumerate(results.pose_landmarks.landmark):
                keypoints.append({
                    'x': landmark.x,
                    'y': landmark.y,
                    'z': landmark.z,
                    'visibility': landmark.visibility
                })
            return keypoints
        else:
            return []

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python mediapipe_pose.py <image_path>")
        sys.exit(1)
    
    image_path = sys.argv[1]
    
    try:
        keypoints = extract_pose_keypoints(image_path)
        print(json.dumps(keypoints))
    except Exception as e:
        print(f"Error: {str(e)}", file=sys.stderr)
        sys.exit(1)