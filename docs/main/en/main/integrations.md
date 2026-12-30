# Integrations
## RenderDoc
> [!IMPORTANT]  
> **Status**: Discontinued in 1.1 <br>
> **Minimum Version**: 1.0

![image](https://github.com/ixray-team/ixray-1.6-stcop/assets/13867290/15de1c4a-cb08-4dd2-a64a-4939e316a1e9)

Support for work (dx11 only) with the ability to connect in real-time (run with the `-renderdoc` key). Also, when running with this parameter, the debug mode for shaders is enabled, allowing you to modify them in RenderDoc
> [!WARNING]  
> As of version 1.1, only launches from the program are supported.  <br>
> To use shader debug mode, use the `-dxdebug` key
## Discord 
> [!IMPORTANT]  
> **Status**: Supported <br>
> **Minimum Version**: 1.0

![image](https://github.com/ixray-team/ixray-1.6-stcop/assets/13867290/c84a6d44-7514-49ec-9a7c-53c064dbe190)

Basic Discord activity integration. The title can be specified in ```engine_external.ltx``` in the `[general]` section in the `title` parameter. The section uses StringTable, which allows you to make translations for different languages. 

## LuaPanda
> [!IMPORTANT]  
> **Status**: Supported <br>
> **Minimum Version**: 1.0

**LuaPanda** - This is a VSCode plugin that allows you to debug Lua scripts. 
> [!WARNING]
> Integration is not available for Release configuration!

1. Install the plugin
2. Open the scripts folder as the root for VSCode 
3. Run the debugger 
4. Connect the game to VSCode 

![image](https://github.com/ixray-team/ixray-1.6-stcop/assets/13867290/537e34a5-3403-49cc-a5fc-dd91d7bdec12)

## IX-Ray Insights
> [!NOTE]
> `develop` branch only. Not available in `default` yet.

> [!IMPORTANT]  
> **Status**: Supported

The built-in CPU and memory profiler replaces Optick and Tracy. The game records an `.ixtrace` capture and **xrInsights** (`xrInsights.exe` next to the game binaries) shows it in Timing Insights (frames, thread timeline, timers, callers/callees, flame graph, log) and Memory Insights (memory graph, tags, threads, queries and an allocations window with a flame graph).

> [!WARNING]
> Recording is not available in the Release configuration!

### Usage

1. Start the game and go to the scene to profile.
2. Start recording: the `trace_start` console command (CPU and memory), `trace_start cpu` or `trace_start memory`; or **Debug → Trace Capture**; or the `-trace` launch option to record from startup.
3. Stop with `trace_stop` or **Debug → Stop Trace Capture**. The log prints the file path (`$logs$/traces`).
4. Open the file in `xrInsights.exe`: double-click it in the list, use **File → Open...**, or drop it onto the window.

You can also watch live: the game waits for xrInsights on `127.0.0.1:1950` (change the port with `-trace_port=<port>`). Press **Connect** on the start page, then **Start CPU + Memory**. Data appears in the tabs as it is recorded, and after **Stop** the game still saves the file.

Panels and limitations are described in [docs/engine/insights.md](https://github.com/ixray-team/ixray-1.6-stcop/blob/develop/docs/engine/insights.md).

## Optick
> [!NOTE]
> `default` branch only. In `develop` Optick is replaced by IX-Ray Insights.

> [!IMPORTANT]  
> **Status**: Supported <br>
> **Minimum Version**: 1.2

**Optick** - is a high-performance, low-overhead profiler for C++, designed for the game industry. It provides all the necessary tools for analyzing and optimizing application performance.
  
> [!WARNING]
> Integration is not available for Release configuration!

### Usage Instructions

1. Download and install [Optick](https://github.com/bommody/optick)
2. Run the Optick application
3. Run the game and go to the area that needs profiling.
  
Profiling can be done in two ways: through the Optick interface or directly in the game.
  
### Method 1: Profiling via Optick
  
1. In the Optick interface, click the Start Profiling Session button in the desired game scene
  
![image](https://github.com/user-attachments/assets/67753532-dd4e-4042-80fc-bf18222c13db)
  
2. Wait for connection — a Connecting message will appear
  
![image](https://github.com/user-attachments/assets/6d774793-d49a-4a18-831a-20fbad187715)

3. After capture is complete, information about the number of recorded frames will be displayed

![image](https://github.com/user-attachments/assets/92847568-c2c3-408e-8529-df2abb3b9ade)

4. To stop profiling, click the **Stop** button
  
### Method 2: Profiling via the Game Interface

1. Run the game;
2. Go to the scene that needs to be analyzed;
3. Activate debug mode: press `Alt + I` (English layout);
4. You will get a cursor, go to the **Tools** tab;
5. Click the **Optick Start Capture** button;
6. To finish profiling, use the **Optick Stop Capture** button in the same tab;
  
![image](https://github.com/user-attachments/assets/73fb8f9d-2732-4c38-9a04-201d2a585075)
  
7. A file named ixray-`date`-`time`-`username`.opt will appear in the game root;
8. Open the file in **Optick**
  
> [!WARNING]
> After capture is complete, the game may crash. This is acceptable behavior.
  
### Recommendations
  
* Long capture is not recommended — it may cause Optick to malfunction.
* Running Optick and the game as administrator allows you to get a more complete set of data for analysis.
