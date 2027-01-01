# Transport

> [!IMPORTANT]
> **Status**: Supported<br>
> **Minimum version**: IX-Ray Platform 1.1

## Overview

Vehicle configuration controls the driver’s seat, cameras, dashboard, usable bones, and trunk. Use the class `SCRPTCAR`.

```ini
class = SCRPTCAR
story_id = aiw_closed
```

## Syntax

### Position in Vehicle
Position is configured in the `car_definition` section. There are several modes:
1. Via bone (original)
```ini
driver_place = seat_left
```
2. Without specifying. Takes root bone (original)
3. Via direct position specification (Lost Alpha)
```ini
driver_position  = 10,10,10 ; Position
driver_direction = 1,0,1    ; Camera direction
```

## Driver cameras

In `[car_definition]`, set `camera_pos` for the first-person camera. `camera_pos2` sets the offset used when switching out of first person. When omitted, it falls back to `camera_pos`.

## Engine and transmission

The table describes the car model user data in IX-Ray Platform 1.4.

| Section and key | Effect |
| --- | --- |
| `[car_definition] auto_transmission` | Enables automatic shifting. |
| `[car_definition] power_increment_factor`, `rpm_increment_factor` | Smoothing factors for increasing power and RPM. Both start at `0.5`. |
| `[car_definition] power_decrement_factor`, `rpm_decrement_factor` | Smoothing factors for decreasing power and RPM. Each defaults to its corresponding increment factor. |
| `[car_definition] power_neutral_factor` | Power multiplier when the accelerator is released. Defaults to `0.25`. Set a value strictly between `0.1` and `1.0`. |
| `[car_definition] fuel_tank`, `fuel_consumption` | Fuel capacity and consumption coefficient. The engine fills the tank when loading these settings and divides the consumption coefficient by `100000`. |
| `[car_definition] main_gear_ratio` | Final drive ratio. Multiplies the ratio of each gear. |
| `[transmission_gear_ratio] R`, `N1`, `N2` and higher | Three numbers for reverse and each forward gear. For forward gears, specify the ratio and two RPM limits. Number forward gears consecutively. |

> [!NOTE]
> In the `develop` branch, gear ratios are read as four-component vectors, and `camera_pos2` is replaced by separate camera keys: `camera_pos_firsteye`, `camera_pos_look`, `camera_pos_free`, `camera_pos_free2`.

## Dashboard
The car supports a dashboard. To do this, you need to create a `dashboard` section in the car model configuration

```ini
[dashboard]
rpm_bone = rpm_strelka                   ; Tachometer bone
fuel_bone = fuel_strelka                 ; Fuel gauge bone
speed_bone = speed_strelka               ; Speedometer bone
rpm_angle = 5.0, -180.0, -240.0, 5.0     ; [NET Online] zero_rpm, max_rpm, min_angle, max_angle
fuel_angle = 5.0, -180.0, -240.0, 5.     ; [NET Online] zero_fuel, max_fuel, min_angle, max_angle
speed_angle = 15.0, -133.0, -250.0, 15.0 ; [NET Online] 0 km/h, 100 km/h, min_angle, max_angle
```
For correct rotation or movement of bones, you need to configure `bind_rotation`

![image](https://github.com/user-attachments/assets/1b802575-632d-4364-b286-d7ac90eac133)

### Setup Examples:
Currently available for configuration: `rpm_*`, `fuel_*`, `speed_*`
```ini
*_bone = bone_name
*_angle = zero_value, max_value, min_angle, max_angle
```
For convenience, angles are also selected via `bind_rotation`

::: details Setup Instructions

#### Configuring `zero_value` and `max_value`

To configure `zero_value`, select a value when the gauge needle points to zero. To configure `max_value` (for tachometer and fuel gauge this value is set in the config, so you choose what the maximum value is, for the speedometer this value is fixed - 100 km/h), select the necessary value.

![image](https://github.com/user-attachments/assets/255a37dd-b615-4205-8f32-5916123184e5)

#### Configuring `min_angle` and `max_angle`
To configure the gauge limits, you need to select the extreme left and right position of the needles and write them in ascending order to the config.

![image](https://github.com/user-attachments/assets/c6b953c1-8db5-4079-8b6b-451d7fcb07f3)

:::

## Usable Bones 
> [!NOTE]
> `default` branch only. In `develop` the engine does not read `usable_bones` and `usable_bones_callback`.

In single-player, `Use()` can invoke a Lua callback for the bone the player is looking at. Configure two lists of equal length in `[car_definition]`.

The engine pairs entries by position. Returning `true` skips the default interaction. Returning `false` or omitting the handler allows default processing to continue.

```ini
[car_definition]
usable_bones = back_wheel, steering_wheel
usable_bones_callback = test_car.fuel_test, test_car.steering_test
```

`gamedata/scripts/test_car.script`

```lua
function fuel_test(car)
    car:add_fuel(10)
    return true
end

function steering_test(car)
    return false
end
```

Set the interaction prompt with the `car_use` string.

```xml
<string id="car_use">
	<text>Use ($$ACTION_USE$$)</text>
</string>
```
> For more information on new script exports, see [here](vehicle-lua.md).
## UI Indicators
![image](https://github.com/ixray-team/ixray-1.6-stcop/assets/13867290/d9b17009-669a-431b-953f-3b44d606f8b8)
### Files: 
* configs/ui/car_panel.xml <-- XML Description of the window 
* configs/ui/textures_descr/ui_car_panel.xml <-- Icon registration on texture 
* textures/ui/car_panel.dds <-- Texture with icons

### XML Window 

::: details Click me to toggle code

``` xml
<?xml version='1.0' encoding="UTF-8"?>
<w>
	<car_panel x="0" y="0" width="1024" height="768"> <!-- The window itself -->
	    <car_static x="840" y="525" width="175" height="100" stretch="1"> <!-- Background -->
			<texture>ui_car_panel_back</texture>
		</car_static>
	     <car_health_progress_bar x="45" y="12" width="114" height="12" horz="1" min="0" max="1" pos="0"> <!-- Health indicator -->
		    	    <progress stretch="1">
		        		<texture r="194" g="8" b="8" a="200">ui_inGame2_inventory_progress_bar</texture>
			        </progress>
		</car_health_progress_bar>
	     <car_fuel_progress_bar x="45" y="30" width="114" height="12" horz="1" min="0" max="100" pos="0"> <!-- Fuel indicator -->
		    	    <progress stretch="1">
		        		<texture r="8" g="122" b="122" a="200">ui_inGame2_inventory_progress_bar</texture>
			        </progress>
		</car_fuel_progress_bar>

		<car_engine_lamp> <!-- Engine indicator -->
			<on x="26" y="47" width="16" height="16" stretch="1">
				<texture r="122" g="122" b="8">ui_car_panel_engine</texture>
			</on>
			<off x="26" y="47" width="16" height="16" stretch="1">
				<texture a="120">ui_car_panel_engine</texture>
			</off>
		</car_engine_lamp>
		
		<car_light_lamp> <!-- Headlights indicator -->
			<on x="44" y="47" width="14" height="12" stretch="1">
				<texture r="122" g="122" b="8">ui_car_panel_light</texture>
			</on>
			<off x="44" y="47" width="14" height="12" stretch="1">
				<texture>ui_car_panel_light</texture>
			</off>
		</car_light_lamp>

		<car_speed_mode x="30" y="77" width="16" height="16" stretch="1"> <!-- Current gear indicator -->
			<text font="font_graffiti" />
		</car_speed_mode>
	</car_panel>
</w>
```
:::

## Trunk 
### Registration 
In the **userdata** config you need to specify the bone name in the `car_definition` section
```ini
trunk_bone = back_wheel
```
![image](https://github.com/ixray-team/ixray-1.6-stcop/assets/13867290/86361179-a30f-432a-b8a8-b40acde72e62)
### Text Hint
```xml
<string id="car_trunk_use">
 <text>Open trunk ($$ACTION_USE$$)</text>
</string>
```
### Icon and Name 
This feature is optional. To activate it, add the following lines to the main car config: 
```ini
name = "niva" ; Car name (Supports text sections)
icon = ui_npc_monster_pseudodog ; car icon
```

## Objects with a seat

> **Minimum version**: 1.4

`CHolderEntityObject` loads settings from the object's own LTX section. The CoC data set ships an example named `holder_stul` in `configs/models/dynamic_objects.ltx`.

| Key | Type and fallback | Effect |
| --- | --- | --- |
| `allow_weapon` | required bool | Allows weapon actions while the actor occupies the seat. |
| `lock_enter`, `lock_exit` | required bool | Prevent entering and leaving respectively. |
| `camera_pos` | vector `0, 0, 0` | Camera position in object-local coordinates. The engine transforms it to world coordinates. |
| `camera_angle` | vector `0, 0, 0` | Vector passed to the camera update along with the position. |
| `exit_pos` | vector `0, 0, 0` | Position assigned to the actor’s physics controller on exit. This loader returns the value directly, so use level coordinates. |
| `use_action_hint` | optional string | Tooltip localization key shown when targeting the object. |

For an instance at a known location, put the exit point in clear space next to the seat. For example, if a test object is at `100, 2, 40`, use `exit_pos = 101, 2, 40` when that point is clear.

## Additional features in the `develop` branch

> [!NOTE]
> These sections apply only to the `develop` branch. The features are not available in `default` yet.

### Passenger Seats
Seats are configured in `car_definition` of the same model as the driver seat. The keys share one number; numbers may have gaps.

```ini
passenger_place_1        = seat_right
passenger_position_1     = 0, 0, 0
passenger_direction_1    = 0, 0, 0
camera_pos_firsteye_passenger_1 = 0.35, 1.39, 0.255

passenger_place_2        = seat_back_left
passenger_position_2     = 0, 0, 0
passenger_direction_2    = 0, 0, 0
camera_pos_firsteye_passenger_2 = 0.0, 1.39, 0.2
```

* `passenger_place_N` — bone name, same as `driver_place`. N starts at 1; numbers may have gaps.
* `passenger_position_N` / `passenger_direction_N` — offset and rotation in degrees relative to the bone, same as the driver.
* First-person view direction and view-angle limits are measured in the occupied seat's axes, so the seat bone rotation and `driver_direction` / `passenger_direction_N` turn the default view and shift the allowed look sector together with the seat (a sideways seat looks sideways in the car).
* `camera_pos_firsteye_passenger_N` — first-person camera position in car local space, same as `camera_pos_firsteye`. The offset from the seat bone's rest position is rotated with the occupied seat, including `driver_position`/`driver_direction` and `passenger_position_N`/`passenger_direction_N`. If the key is missing, `camera_pos_firsteye` is used.
* `camera_pos_firsteye_seat_offset` (if set) overrides both with a single offset in the seat's axes (after the position/direction tune), shared by all seats.
* Up to six passenger seats are supported. A missing bone skips only that seat and logs a warning; without `passenger_place_*` keys the car behaves as before.

Three independent restrictions are available in `[doors]` and in individual bone sections. All default to `false`. Bone settings take precedence. `no_entry_exit` blocks boarding and exiting even through an open door. `no_open_inside` prevents opening and closing from the cabin. `no_open_outside` prevents both actions from outside. For a cabin-operated panel that cannot be used for passage, enable `no_entry_exit` and `no_open_outside`.

For hinged doors, `linear_factor` scales resistance to linear motion and `angular_factor` scales resistance to rotation. Set either factor in `[doors]` or in a bone section. A bone value, including `0`, overrides only the corresponding factor in `[doors]`. Each factor defaults to `0` when omitted in both sections. Both types of resistance switch off when the door closes fully and return when it opens again.

In `[air_resistance]`, `linear_factor` and `angular_factor` each default to `1`. For a physical bone, setting just one resistance factor preserves the other component. Hinged doors follow the `[doors]` rules above. Velocity limits require both `linear_limit` and `angular_limit`. Threshold scales require both `linear_scale` and `angular_scale`. The engine ignores an incomplete pair.

Entry: if the car was left in first person, the player takes the seat nearest to the entry point; if it was left in third person, always the driver seat. While seated, the player can change seats: in first person look at another seat bone (within 25° and up to 4 m) and press the use key. The hint is rendered from the `car_seat_switch` string; looking at a door near a seat gives the seat priority. The seat check works on bone direction and does not test interior geometry occlusion. In first person the door hint appears when aiming at a door the seated player can act on: a closed door with a free group shows `car_character_use` (“Open door”), an open or opening one shows `car_door_close` (“Close door”). `no_open_inside` doors, the trunk, recursive chains and broken doors are not highlighted. Outside, the hint also follows the door state: a closed normal door shows “Open door”, an open or opening one shows “Close door”; for a recursive chain the state is taken from the whole chain. When using the car would board it — aiming through an open doorway, at a broken door, at a rigid door without a physics joint or at a car without doors — the hint is `car_enter` (“Enter”). A rigid door never opens or closes and always stays closed, and passage depends on `no_entry_exit`. If there is neither a door action nor an entry, the push hint (`car_push`) remains near the car. In first person inside, when there is no seat switch or door action but exiting is possible, the hint is `car_exit` (“Exit”): a car without doors is always exitable; otherwise a suitable exit door is required (a rigid door also works when the passage check passes), and aiming at a non-broken jointed leaf that is not the trunk or a recursive chain consumes the use key and does not offer the exit hint.

A passenger cannot drive the car: engine, transmission, throttle, brake, steering, nitro, horn and lights are unavailable. Cameras, night vision and the turret still work. The player returns to their own seat after leaving the turret.

Passenger animation: legs come from the car's driver set, torso and head from the regular actor idle. The old single full-body idle set is used as is.

In the vehicle section of `vehicles.ltx`, `driver_hide_first_person` hides the whole player model in first person (default: `true`). Set it to `false` to show the model. `driver_hide_head_arms_first_person` can then hide the driver's head and arms or just the passenger's head; it defaults to `false`.

`driver_first_person_escape_angle` sets the sideways look threshold in degrees. Beyond it, the torso turns while the legs stay seated and the separate driver hands keep their grip on the wheel or gear lever. A zero or omitted angle disables the turn.

`driver_first_person_legs` (`auto`, `none`, `on`, default `auto`) enables first-person legs in a car on the driver and passenger seats. The legs come from `legs_visual` in the outfit or hands HUD section (`actor_hud_*`): `auto` enables them only when the model file exists, `on` enables them when `legs_visual` is set and logs an error if the file is missing, `none` disables them. Third person and other players keep the regular actor model. `legs_shift_delta` does not apply to car legs.

The occupied seat is saved; old saves open on the driver seat. In multiplayer the seat is shared between clients: other players see a passenger on that seat, and changing seats updates it for everyone. If a client has no matching bone or `passenger_place_*` key, the player is shown on the driver seat.

Multiplayer also shares the car state: engine, lights, transmission, health, fuel, doors and wheels. The client sitting in the car is the source of that state; other clients receive a network snapshot and cannot overwrite an occupied car. If a client model has a different door or wheel set, its state is not applied. Weapons and turrets, ammunition and the trunk are not synchronized in multiplayer yet.

### Vehicle battery

> [!NOTE]
> Battery simulation, needle calibration, the extended HUD and particle fallback lists require a build with the corresponding `develop` changes. These changes have yet to be published.

In single player, specify a replacement item in the vehicle section of `vehicles.ltx`. Vehicles can inherit these keys from `[m_car_base]`. This example uses a medkit for testing and shows the defaults for the other keys.

```ini
battery_item = medkit
battery_initial_charge = 0.7
battery_start_consumption = 0.02
battery_charge_rate = 0.001
battery_light_consumption = 0.0005
```

If `battery_item` is missing or empty after inheritance, charge stays at 100% and consumption and replacement are disabled. The same applies in multiplayer.

| Key | Effect |
| --- | --- |
| `battery_initial_charge` | Fraction of capacity from 0 to 1. Two comma-separated values such as `0.32, 0.89` define a random initial charge range. |
| `battery_start_consumption` | Cost per start attempt, including failed attempts. Starting requires a positive charge sufficient for at least one attempt. |
| `battery_charge_rate` | Maximum fraction of capacity generated per second. Output rises from half at idle to full at the midpoint of the RPM range. The alternator produces no charge while cranking. |
| `battery_light_consumption` | Load per second from working headlights when switched on. It is subtracted from alternator output. Open doors and automatic interior lights draw no charge. |

With these values, charge stays constant at idle with the headlights on. With the engine off, headlights drain 3% of capacity per minute even after the driver leaves and physics goes to sleep. The lights go out when the battery runs flat with the engine off. Simulation runs only while the vehicle is online in ALife. Charge is saved with the vehicle. Older saves without battery data use the initial charge.

To replace the battery, stop the engine and slow to 1 km/h or less. While seated or with the trunk open, select **Replace battery** on the item in the backpack or trunk. This consumes one item and restores full charge. Replacement is unavailable at full charge, while cranking or after an explosion.

In builds without `MASTER_GOLD`, sit in a vehicle and run `rs_car_recharge` without arguments to fully charge the battery without consuming an item. Use `rs_car_info on` to see the current charge percentage. See also [reading and changing charge in Lua](vehicle-lua.md).

### Needle calibration

In the needle bone section, `*_offset` sets the scale zero in degrees relative to the bone's original pose. It applies from the first frame, even with the engine off. Only the deflection from that zero is animated.

Supported keys are `speedometer_offset`, `tachometer_offset`, `fuel_offset`, `temp_offset`, `pressure_offset`, `battery_offset`, `gauge_offset`, `tire_pressure_offset`, `brakes_pressure_offset` and `brakes_pressure_apply_offset`. A negative `*_factor` reverses the entire scale, including its zero, on the speedometer, tachometer and pressure gauge. Clock offsets still use time units.

With the engine running, the fuel needle targets `fuel_offset + fuel_angle × fuel fraction`. To preserve old readings, convert a nonzero offset once using `new fuel_offset = old fuel_offset × π / 180 × fuel_angle`. For example, with `fuel_angle = 66`, change `-31` to `-35.7`.

#### Ammeter and voltmeter

```ini
[battery]
battery
battery_offset = 0
battery_angle = -9
battery_factor = 1
battery_voltmeter = false
```

Let `Q` be the charge fraction and `I` the alternator output minus headlight load divided by `battery_charge_rate`, clamped to −1 through +1. With zero charge rate, `I` is −1 under discharge and 0 without load. Full deflection from the scale zero is `battery_angle × (1 + battery_factor)`, or −18° in this example.

| Mode | Deflection from `battery_offset` |
| --- | --- |
| Ammeter, `battery_voltmeter = false` (default) | Full deflection times `I`. For positive current, multiply the reading by `1 − 0.8 × Q` as well. Discharge reverses the needle. Cranking gives full reverse deflection. |
| Voltmeter, `battery_voltmeter = true` | With the engine running, the angle is `battery_angle × Q × (1 + battery_factor × max(0, I))`. With only the headlights on it is `battery_angle × Q`. While cranking it is `battery_angle × Q × 0.35`. |

Both gauges return to the scale zero when the engine, starter and headlights are off. Ammeter taper affects only the needle. With battery simulation disabled, the gauge ignores the mode setting, follows RPM while the engine runs and returns to `battery_offset` when it stops, even with the lights on.

### Extended vehicle HUD

For SoC, CS and CoP, check both layouts in `configs/ui/car_panel.xml` and `car_panel_16.xml`. Add any of these optional indicators alongside the existing engine and headlight lamps in `car_panel`. Define each state as a child XML node with its own texture.

| Node | States |
| --- | --- |
| `car_handbrake_lamp` | `on` when the handbrake is engaged, otherwise `off`. |
| `car_battery_lamp` | Below 50%, shows `on` (yellow). At 10% or less, alternates between `on` and `critical` every 0.5 s. Insufficient charge to start takes priority and shows steady `critical` (red). Otherwise, or with simulation disabled, shows `off`. |
| `car_wheels_lamp` | `partial` for some broken wheels, `all` for all wheels broken, otherwise `off`. |
| `car_detector_lamp` | Hidden without a mounted detector. A mounted detector shows `off` until it detects an artifact, then `on`. |

The optional child `<nitro_color r="255" g="0" b="0" a="255" />` inside `car_engine_lamp` sets the engine lamp color while nitro is active. The default is red.

The `motion_icon_offset_y` and `quick_slots_offset_y` attributes of `car_panel` shift the standalone player indicator (SoC) and quick slots (CoP) vertically, respectively. Negative values move the block up in UI units. Both default to 0. Hiding the panel or exiting restores the original positions. An indicator embedded in the minimap stays in place.

### Particle fallbacks

In the model config, list effect or group names in order of preference, separated by commas. The engine selects the first available entry. A single name still works.

```ini
[damage_particles]
car_damage_particles3 = weapons\flame_rocket, static\monsters_fire_idle
```

- In `[damage_particles]`, lists work with `car_damage_particles1`, `car_damage_particles2`, `car_damage_particles3`, `wheels_damage_particles1` and `wheels_damage_particles2`.
- In `[car_definition]`, use `exhaust_particles`, `exhaust_particles_damaged`, `nitro_particles` and `pop_particles`. For `exhaust_particles`, the engine also tries `vehiclefx\exhaust_1` after the list.
- For explosions, use `explode_particles` in `[explosion]`.

If none of the listed names match, the engine logs a warning. If there is no available default either, only the visual effect is skipped. Explosion sound, timing and damage are preserved.

### Tire pressure gauge

In the needle bone section of the model config, replace the generic `gauge` placeholder with:

```ini
[tire]
tire_pressure
tire_pressure_min_angle = 0
tire_pressure_max_angle = 110
```

With the engine running, the target angle is `min + (max - min) * (intact wheels / all wheels)`. All physical wheels count, not just driven wheels. A wheel counts as broken only when fully destroyed, at the same threshold used by the existing radius reduction; partial damage does not affect the reading. Repair restores the reading. For example, three intact wheels out of four give 75° on a 0–100° scale.

Angles are in degrees relative to `tire_pressure_offset` (default 0°), with the same rotation direction as `gauge_angle`. Negative angles and reversed scales are supported. Both limits default to 0. With the engine off or no wheels, the needle smoothly returns to `tire_pressure_offset`. After loading, the reading follows the restored wheel state. When migrating, remove `gauge` and `gauge_angle` from this section and use the settings above instead.

### Driver steering animation

In `[veh_base_animations]` (`configs/models/vehicles/veh_base.ltx`):

```ini
driver_steering_animation = true
```

Defaults to `true`, including when omitted. Set `false` to keep the driver in steering idle regardless of steering input and hold first-person hands at their neutral grips, without wheel-following rotation, regripping or steering wrist twist. Applies to both old and new animation sets, including the personal-weapon set. Gear changes and other hand movements remain active. Physical steering, road wheels and the steering wheel itself are unchanged. Individual vehicles can override the value in their `[animations]:veh_base_animations` section.

### Driving with a personal weapon

In the vehicle section of `vehicles.ltx`:

```ini
personal_weapon_restrict_driver_controls = true
```

Defaults to `true`. With an allowed personal weapon drawn, the driver can use throttle, brake/reverse and the handbrake. Steering (including tracked pivots), manual shifting, engine toggling, nitro, horn and vehicle lights are blocked. Drawing the weapon cancels held steering, nitro, horn and manual gear hold without releasing the pedals. Looking, cameras, night vision and exiting remain available. Cancelled commands must be pressed again after holstering. Set `false` to lift these restrictions for personal weapons. Weapon permissions are configured separately.

In the updated `develop` version, **automatic shifting pauses** while a personal weapon is active or an item HUD animation is visible, regardless of this key. An item animation such as using a medkit in Gunslinger hides the hands on the steering wheel. Driving restrictions apply for the duration of the animation even with `false`, with pedals and handbrake still available. On a turret, item use keeps its timing and effects while suppressing the item animation and associated camera effects.

### Emission and psi storm shelter

```ini
[car_definition]
surge_protection = true
```

Defaults to `false`. All seats provide shelter from emissions in CS, CoP and CoC, and from psi storms in CoC. Protection ends on exit. Custom scripts, including SoC mods, can check `db.actor:IsInSurgeProtectedCar()`.

### Independent suspension camber

Set defaults in `[wheels_params]` and override individual values in each wheel's section. When a pair has `wheel_tilt_factor > 0`, both wheels use axle tilt alone, even when the axle is level.

```ini
[wheels_params]
wheel_camber        = 0
wheel_camber_gain   = 25
wheel_camber_limit  = 10
wheel_camber_offset = 0
```

* `wheel_camber` adds static camber in degrees. Negative angles tilt the top of the wheel inward.
* `wheel_camber_gain` sets degrees per metre of vertical wheel travel relative to the chassis. At `25`, 10 cm of compression adds −2.5° and 10 cm of extension adds +2.5°.
* `wheel_camber_limit` caps only the dynamic component in either direction, in degrees.
* `wheel_camber_offset` shifts the neutral height from the wheel's bind position in metres. Use `0.06` if the wheel rises 6 cm under the vehicle's weight.

The engine defaults to `10` for the limit and `0` for the other settings. Camber is visual only.

### Wheel tilt on a solid axle

In each axle's `suspension` section, set how closely both wheels follow the axle's tilt:

```ini
[back_axle]
suspension
first_wheel       = back_left_wheel
second_wheel      = back_right_wheel
wheel_tilt_factor = 1
```

`0` (default) disables tilt, `0.5` applies half the angle, and `1` applies the full angle. Tilt is calculated from the height difference between wheel centers relative to the vehicle body and affects visuals only. Leave it disabled if a single bone controls springs on both sides of an independent suspension.

### Body dents

In R4, set the following option in `configs/misc/vehicles.ltx`. In Car Pack, set it in `[m_car_base]` for all vehicles or override it in an individual vehicle section.

```ini
body_deformation_factor = 0
body_deformation_max_offset = 0
body_deformation_randomness = 0
body_deformation_bulge = 0
body_deformation_spread = 0
body_deformation_radius_factor = 1
body_deformation_light_limit = 0
body_deformation_light_radius = 0.35
body_deformation_glass_limit = 0
```

- The effect is off when the key is missing or set to `0`. Use `1` for standard dents or `2` for wider, deeper dents. Very large impacts have a depth limit.
- `body_deformation_max_offset` limits the total displacement of each vertex in metres, including overlapping impacts. For example, `0.25` limits movement to 25 cm. At `0`, each dent still has an automatic depth limit based on its radius, folds and metal displacement.
- `body_deformation_randomness` controls fold strength from `0` to `4`. Zero removes folds. Start with `1` to `1.4`. Amplitude tapers off at high settings. Each new dent has its own pattern, which persists through partial repairs and reloads with the same settings.
- `body_deformation_bulge` raises the rim around the dent. Values range from `0` to `2`. For a 20 cm dent, `0.12` adds up to 2.4 cm of lift compared to the same dent with the rim disabled.
- `body_deformation_spread` moves metal away from the impact point perpendicular to the impact direction. Values range from `0` to `2`. For a 20 cm dent, `0.08` gives up to 1.6 cm of sideways movement.
- Set either rim lift or spread to `0` to disable it. Strong folds and spread can reduce the maximum dent depth. Sparse meshes and overlapping dents can still produce sharp creases or intersecting parts.
- High `body_deformation_bulge` and `body_deformation_spread` values reduce the allowed dent depth to prevent surface inversion. Adjust one at a time to compare their effects.
- `body_deformation_light_limit` is the local displacement in metres that breaks a lamp. At `0.08`, a lamp goes dark once it moves 8 cm or more. Repairing the dent below that threshold restores the lamp if its switch is on. A missing or zero limit prevents failure. With body dents enabled, the light and its glow follow the body even at a zero limit. The beam keeps its direction.
- The vehicle limit covers headlights, markers, brake lights, reversing lights, cabin lights and lights that come on with the engine. Override it with the same key in a light section of the model data. Sources in the same group on the same bone within 10 cm of a lamp centre work together. The spotlight takes priority for the centre and any explicit limit. Distant lamps on the same bone can fail independently.
- Set `light_break_sound` in the model’s `[car_sound]` section or in `[veh_base_car_sound]` in Car Pack’s `veh_base.ltx`. The default is silent. Use a sound path without the extension or a comma-separated list of variants. When several lamps break together, one sound plays at the lamp that moved the most, even with the lights switched off. After repair, the lamp can break and play the sound again.
- `body_deformation_light_radius` sets the distance in metres within which a broken headlight hides emissive geometry. Each triangle belongs to the nearest lamp on its bone, measured from the triangle centre. The vehicle setting applies to spotlight bones and the root bone. Override it in a model light section such as `[f1]`. A positive override also enables the distance limit for a point light. Missing or nonpositive values fall back to the vehicle setting, then `0.35` m. Beam range and the failure threshold stay unchanged.
- `body_deformation_glass_limit` sets the glass break threshold in metres. At `0.04`, a single vertex moving 4 cm hides the entire connected pane. This applies to every surface using `models\window`, including instrument covers and headlight lenses. Other shaders are unaffected. A zero or missing limit disables glass breakage.
- Repair restores the pane once every vertex is below the threshold. Current dents determine the state. Collision shapes and bullet penetration stay unchanged.
- Glass sounds come from the material library. When a lamp and a pane break together, a configured `light_break_sound` takes priority. Each vehicle plays at most one break sound per 0.15 seconds.
- A dent at a hinge moves the visible pivot of the door, boot lid or powered leaf. Attached parts follow the leaf. The closed panel still fits the dented opening, and repairs restore the pivot. The physical joint, collision shapes and interaction areas stay unchanged. No extra setting is needed.
- `body_deformation_radius_factor` multiplies the impact radius by a value between `0.1` and `4`. Use `0.5` for half the radius or `2` for double. Narrow dents have a reduced depth limit to prevent the surface from folding over.
- When a dent reaches a wheel center, the wheel and its child parts shift horizontally and turn about the displaced axle. The center height, collision shape and suspension travel stay unchanged. Repairs restore the wheel position. Track rollers stay on the belt path. Tire compression at ground contacts has its own settings.
- When a dent reaches the steering wheel axis (`steer`) or gear lever pivot (`gear`), the entire part moves and rotates about its new pivot. Repairs move it back with the body. No extra settings are required.
- Dent depth depends on how quickly the contact points approach each other along the surface normal, including rotation of both bodies. A rolling vehicle can dent its roof even at full health. Ordinary repairs remove these dents. Glancing contact without approach, wheel hits and bullets do not create dents. Collision shapes and the damage calculation stay unchanged.
- All meshes of the main model share the same displacement near the impact, including glass and interior parts. Separately drawn driver and item models keep their shape.
- A single contact makes a round dent. If the body hits the same obstacle at several points during `collision_hit_cooldown` (usually 0.1 seconds), one dent can extend along the panel, for example from the bumper to the upper cab. At the end of the interval the strongest contact sets the peak depth. Relative impact strength controls the depth towards either end. The model dimensions along each axis limit the distance between contacts.
- Secondary contacts deal no extra damage and do not restart the timer. Only body bones in `[collision_damage]` that pass `collision_hit_threshold` qualify. Wheel contacts, impacts from substantially different directions and contacts below 10% of the strongest hit are excluded. Setting `collision_hit_cooldown = 0` disables grouping within the interval.
- Saves hold up to eight dents per vehicle. Nearby impacts in the same direction merge. Repairing a car from 60% to 80% health halves the depth of every dent. Full repair restores the original shape.

#### Obstacle-shaped impact dents

- With `body_deformation_factor > 0` in R4, impact strength controls dent depth while the obstacle surface controls its shape. Supported surfaces include solid level triangles and physical boxes, cylinders and spheres, including adjacent parts of compound collision shapes. When two cars collide, each receives its own dent without changing damage calculation.
- Repeated impacts first compress protruding parts of the already damaged model. The surface between vertices of long bumper polygons also counts. Each event applies one dent regardless of contact count. Physical shapes and handling stay unchanged.
- A wall or flat box face requires a continuous patch around the impact spanning at least 0.75 m and three grid steps along both axes. After a corner hits first, body parts still protruding beyond the impact plane are compressed further; small surface detail and deeper existing dents remain. Oblique impacts compress the near side more strongly.
- Poles, cylinders, spheres and narrow faces retain a local imprint. Compound objects use the shape of the part actually touched. Wall boundaries and openings use a 21 × 15 grid with additional midpoint checks; smaller gaps and details may be smoothed out. Up to 32 physical primitives are used. Missing reliable surface data, more than 256 suitable triangles or an impact without local contact data falls back to the previous local or elongated dent.
- No new keys are needed. Saves hold up to eight dents. Overlapping broad-surface imprints can accumulate with direction changes of up to 5°. Old saves remain readable. Partial repair reduces both dent depth and additional wall compression; full repair removes deformation.

### Tire deformation

R4 can deform tires with cylindrical collision shapes. Set defaults in `[wheels_params]` and override individual settings in each wheel bone's section.

```ini
[wheels_params]
tire_deformation       = true
tire_rim_radius_factor = 0.55
tire_bulge_factor      = 0.35
```

- `tire_deformation` is off by default. It affects the tire mesh and its shadow. Physical contact softness is configured separately.
- `tire_rim_radius_factor` sets the rigid radius around the axle as a fraction of the original collision radius. For a 0.5 m radius, `0.55` protects 27.5 cm. Values above `1` are valid if the rim exceeds the collision radius. A puncture preserves this boundary.
- `tire_bulge_factor` sets the maximum bulge on each side as a fraction of compression from 0 to 1. With `0.35`, 2 cm of compression produces up to 7 mm of bulge.

The tire can compress down to the rim. Reducing the physical radius after a puncture automatically increases compression under load.

Bind the tire vertices to the wheel bone. A tire can deform against two level surfaces at once, such as a road and a curb edge, when physics reports both contacts. Contacts with similar normals share a footprint. Water and sidewall contact against a wall do not deform the tread. Airborne tires recover their shape. Sleeping vehicles retain their footprints.

In the R4 console, `r4_tire_deformation off` restores the standard wheel shader for the mesh and its shadow. The engine stops collecting and sending deformation contacts at all speeds. Vehicle handling, traction and tire tracks stay unchanged.

Use `r4_tire_deformation on` to restore deformation on wheels with `tire_deformation = true` at the next surface contact. This does not wake parked vehicles. Their tires remain round until physics resumes contact detection. The switch defaults to on, also accepts `0` and `1`, and takes effect on the next frame.

R4 fades tire deformation as its estimated size on screen drops from 1.5 to 0.5 pixels. At 0.5 pixels or less the shader skips deformation. The calculation accounts for output height and scope magnification. Moving closer reveals the compression again, even when the vehicle is asleep.

### Visual tracks

Include each track in the vehicle skeleton. In the bind pose, lay out the links at a uniform pitch along model +Z. Keep their X coordinate on the intended side of the vehicle and face the inside of the belt toward +Y. Place each link bone at its trailing pin.

Create a `track_left` parent with direct children named `track_left_1`, `track_left_2` and so on without gaps. Leave these bones without collision shapes. Order the track branch after the wheels in skeleton traversal. Each bone moves its entire section as one piece. Give each shoe a separate bone if it needs to articulate independently.

```ini
[car_definition]
tracks = track_left

[track_left]
drive_wheel = back_left_wheel
wheels = back_left_wheel, back_left_down_wheel2, back_left_down_wheel, front_left_down_wheel2, front_left_down_wheel, front_left_wheel, back_left_up_wheel, front_left_up_wheel
offset = -0.051
drive_teeth = 13
drive_phase = -7.4
links_per_bone = 2
```

- List all wheels on one side in `wheels`, including the return rollers and `drive_wheel`. All must be registered vehicle wheels. The common `offset` adds to their collision radii in metres. Increasing it lowers the bottom run deeper into the ground.
- If `drive_teeth` is zero or omitted, belt speed follows the rotation and physical radius of `drive_wheel`. For a sprocket specify its tooth count and the number of shoes per bone in `links_per_bone` (default 1). Tooth count must exceed twice the shoes per bone.
- Each tooth advances one shoe. Shoe pitch and tooth count determine the sprocket pitch radius independently of the collision shape and `offset`. The sprocket must extend beyond the other wheels along the vehicle. Set `drive_phase` in degrees from the outermost point of the sprocket to the first pin at bind pose. Positive angles shift the bottom run toward +Z. The default is 0.
- Belt length equals pitch times link count. Excess length adds sag to the upper run. A short belt stretches lengthwise. Vehicle physics and collisions remain unchanged.
- For the other side add the `track_right` branch, a `[track_right]` section with the right wheels, and set `tracks = track_left, track_right`. Omitting `tracks` disables the feature. Look for `[car_tracks]` in the log to diagnose setup errors.

### Skid steering

Set `track_drive = true` in `[car_definition]` to couple the driven wheels on each side. Coupling defaults to off and works even with `track_turn_factor = 0`. Include return rollers in `driving_wheels` if they should follow the belt. All driven wheels must attach to the same chassis. Wheel inertia determines the shared belt speed on each side, including while airborne, braking or coasting. Smaller rollers spin faster.

Ordinary rollers use their current collision radius. One revolution of a toothed sprocket advances the belt by tooth count times shoe pitch, independently of visual `offset`. If only one visual belt exists, a wheel within 1 cm of the reflected sprocket position inherits its gearing. Configure both visual belts for different sprockets.

Skid steering works independently of visual tracks. List each driven wheel on both sides once in `driving_wheels`. A conventional tracked tractor can omit `steering_wheels`. The wheel bone's bind-pose X coordinate determines the side. Negative X denotes the left side, positive X the right. Centreline wheels keep their normal speed.

```ini
[car_definition]
track_drive = true
track_turn_factor = 0.7
steering_speed = 0.53
```

With `track_drive = true` and the engine running, steering brakes the inside belt under power and while coasting, including in reverse. On key release, steering returns to centre at `steering_speed`. Switching sides takes the input through centre before the other belt starts braking.

At full steering, `track_turn_factor = 0.7` limits the inside belt to 30% of the outside speed. `track_turn_speed_delta` subtracts an additional speed in km/h. Steering input scales both reductions before the limit is clamped to zero. For example, with a factor of `0`, a delta of `6` and an outside speed of 2 km/h, one-third input stops the inside belt. Set both parameters to zero to disable skid steering.

Under power the service brake torque of wheels in `breaking_wheels` helps hold a stopped belt. The chassis can still slide on slippery surfaces. With `track_drive` off, steering changes only the motor speed targets under power.

Steering uses the shared outside belt speed when coupling is active. Without coupling the outside speed is the mean surface speed of driven wheels with recent ground contact and no detected wheelspin. If none qualify, the vehicle's longitudinal speed is used. For skid steering, `steering_speed` sets how fast steering input builds up. At `0.5` it takes 2 seconds to reach full input from centre, at `1` it takes 1 second, and at `2` it takes 0.5 seconds. Service brakes and the handbrake retain priority.

Engine rpm follows the mean of all driven wheels, including during skid steering and in reverse: slowing the inside belt lowers the rpm more than following the outside belt alone.

With `track_drive = true`, steering redistributes both drive torque and target speeds under power. The inside target drops and the outside target rises by the same amount. At full steering with zero speed delta, `track_turn_factor = 0.7` gives the outside belt 170% of normal torque and the inside belt 30%. At `1` the split is 200%/0%. Brake torque is independent. Reverse uses the same multipliers.

Brake settings `break_torque` and `hand_break_torque` are resolved independently in this order: individual wheel section → `[wheels_params]` → `[car_definition]`. A setting omitted from `[wheels_params]` retains the vehicle value; an explicit `0` disables that brake on the wheel.

#### Pivoting a tracked vehicle

With the engine running, hold forward and reverse together and steer. By default, `W + S + D` turns the nose right and `W + S + A` turns it left, even when rolling backwards. Entering a pivot on the move carries over the existing steering input.

On tracked vehicles without steering input and on all-wheel-drive vehicles, `W + S` behaves like releasing both keys: normal axle friction, engine braking, RPM and transmission updates remain active. The handbrake takes priority. Tracked pivot turns with `W + S` and steering are unchanged.

Pivoting requires `track_drive = true`, positive `steering_speed` and at least one nonzero skid steering setting. At full input, each belt targets half the sum of `track_turn_speed_delta` and `track_turn_factor` times the first gear speed limit. The target is capped at the first gear limit. Use km/h throughout this calculation.

For example, with `track_turn_factor = 0`, `track_turn_speed_delta = 6` and a first gear limit above 3 km/h, a right pivot drives the left belt forwards and the right belt backwards at up to 3 km/h each. When the vehicle is moving, one side brakes harder first. Below 3 km/h of longitudinal speed, that side gradually reverses. The command ramps up and down at `steering_speed`.

During the transition, outside belt torque is temporarily reduced so its traction does not cancel inside belt braking and sustain straight crawling. The torques smoothly equalize as the hull stops. This does not require `track_turn_assist`.

Engine RPM uses the magnitudes of the driven wheel speeds during the pivot. If enabled, `track_turn_assist` depends on grip on both sides and blends in with belt reversal even while friction still holds the rollers: the hull need not stop first. Actual turning speed depends on available torque and the surface.

### Traction and Wheel Slip
The wheel states `buxe` (wheelspin), `slide` (sliding) and `breaking` (locking) are configured in the car section of `vehicles.ltx` with existing keys. There are no new keys; `0` disables the matching state and leaves the wheel with its normal grip:

```ini
wheels_spin_factor_start = 0  ; zero in either spin factor disables buxe and breaking
wheels_spin_factor_stop  = 0
slip_sliding_threshold   = 0  ; disables slide
vel_sliding_threshold    = 10 ; 0 removes the common speed gate, not the states themselves
```

* `buxe` and `breaking` work only while both spin factors are positive. Zero in either of them disables both states.
* `slide` is disabled by `slip_sliding_threshold = 0`.
* `vel_sliding_threshold = 0` removes the common speed gate for `breaking`, `slide` and ABS: the states can trigger at any speed. Keep the threshold non-zero if ABS should work as before.
* A disabled state neither reduces grip through its multipliers nor sets its flags, so the matching skid sounds and tire trails disappear while the normal rolling sound remains. Nitro and ABS are unaffected unless disabled separately.
* Lateral sliding is still used for steering and brake boost; at `slip_sliding_threshold = 0` the threshold check for the brake boost is skipped.
* To disable all three states while keeping ABS: `wheels_spin_factor_start = 0`, `wheels_spin_factor_stop = 0`, `slip_sliding_threshold = 0`, and leave `vel_sliding_threshold` non-zero.
* With `buxe` disabled the burnout flag is never raised, so `steer_spin_boost` does not trigger; `steer_speed_boost` keeps working.
* `steer_speed_boost_threshold` sets the transition speed in km/h (default `10`): above it `steer_speed_boost` applies, at or below it `steer_spin_boost` applies.
* `steer_speed_boost` limits the steering assist by the current yaw rate both forward and in reverse: in reverse the car turns in the expected direction, the assist is half as strong as forward and, as forward, fades as the car rotates so it cannot spin without a limit.

## See also

- [Vehicles in Lua](vehicle-lua.md)
- [Gamepads](gamepads.md)
