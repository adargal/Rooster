# Morning Tasks App

A fun, interactive web app designed to help kids complete their morning routine. Features Hebrew interface, colorful design, sound effects, and celebration animations.

## Features

- Interactive checklist with 8 morning tasks in Hebrew
- Different sound effects for each completed task
- Progress bar tracking completion
- Celebration with confetti and applause when all tasks are done
- Tasks fade out on completion
- Persistent state (progress saved in browser)
- Mobile-friendly responsive design
- Accessible on all devices on your local WiFi network

## Morning Tasks

1. קמתי בבוקר (Woke up)
2. סידרתי את המיטה (Made the bed)
3. אכלתי/שתיתי (Ate/Drank)
4. צחצחתי שיניים (Brushed teeth)
5. התלבשתי (Got dressed)
6. הלכתי לשירותים (Used the bathroom)
7. סידרתי את התיק (Packed my bag)
8. מילאתי בקבוק מים (Filled water bottle)

## Requirements

- Node.js (v12 or higher)

## Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/rooster.git
   cd rooster
   ```

2. No dependencies to install - uses only Node.js built-in modules!

## How to Run

1. Start the server:
   ```bash
   node server.js
   ```

2. The terminal will display URLs to access the app:
   - `http://localhost:3000` - Access from the computer running the server
   - `http://YOUR_IP:3000` - Access from other devices on your WiFi network

3. Open the URL in any web browser

## Accessing from Other Devices

1. Ensure the device is connected to the same WiFi network
2. Use the IP address URL shown in the terminal (e.g., `http://192.168.1.100:3000`)
3. Open the URL in a web browser on your phone or tablet

## Usage

- Click on any task to mark it as complete
- Each task plays a unique sound effect when completed
- Watch the progress bar fill up as tasks are completed
- Complete all tasks to see the celebration with confetti and applause
- Click "התחל מחדש" (Start Over) to reset all tasks

## Stopping the Server

Press `Ctrl+C` in the terminal to stop the server.

## Customization

You can easily customize the app by editing `server.js`:
- Modify task list (lines 222-269)
- Change colors in the CSS section (lines 15-204)
- Adjust sound effects (lines 356-469)
- Update celebration behavior (lines 481-528)

## Troubleshooting

- **Can't access from other devices?** Check that your firewall isn't blocking port 3000
- **IP address not showing correctly?** Make sure you're connected to WiFi
- **Sounds not playing?** Ensure browser has audio permissions enabled

## License

MIT License - Feel free to use and modify for your needs!

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.
