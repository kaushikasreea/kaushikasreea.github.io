# Kaushika Sree A

**Senior Design Verification Engineer** at Edveon Technologies · Chennai, India

I verify ASIC and SoC designs using SystemVerilog, UVM and formal methods. At Edveon, I lead functional verification work from test planning to coverage closure.

A register can read back the value I wrote even when the block ignores it. I pair UVM register sequences with assertions to check both the stored value and the behavior it should trigger.

[Portfolio](https://kaushikasreea.github.io/) · [Verification projects](https://kaushikasreea.github.io/#projects) · [LinkedIn](https://www.linkedin.com/in/kaushikasreea/)

## Selected verification work

| Design | Verification question | How I check it |
| --- | --- | --- |
| Automotive power ICs | How does the regulator respond when voltage drops or current spikes? | I inject faults into mixed-signal models and trace the response through the RTL. |
| Battery safety | Can a fault reach the safety logic? | I combine constrained-random simulation with formal connectivity checks in JasperGold. |
| Interface timing | Where does a transfer go out of sequence? | I vary transaction timing in simulation and compare waveforms on both sides of the interface. |

## How I debug

When a regression fails, I trace the waveform back to the first point where the observed behavior differs from the specification. I work with the RTL and modeling teams to isolate the cause, then use assertions and coverage to check the fix.

To request my résumé, [get in touch](https://kaushikasreea.github.io/#contact).

**Languages and methods** · SystemVerilog, Verilog, C, UVM, UVM RAL, SVA  
**Tools** · JasperGold, QuestaSim, SimVision, vManager, Git

## Maintaining this portfolio

[Start a handover](docs/CHATGPT_HANDOFF.md) · [Contributor guide](AGENTS.md) · [Development history](docs/DEVELOPMENT_HISTORY.md)

| I want to… | Guide |
| --- | --- |
| Find the source for a section or interaction | [Architecture](docs/ARCHITECTURE.md) |
| Adjust colors, typography or the portrait | [Design system](docs/DESIGN_SYSTEM.md) |
| Locate the portrait, illustrations, icons and fonts | [Asset guide](docs/ASSET_GUIDE.md) |
| Test, publish or revert an update | [Maintenance](docs/MAINTENANCE.md) |
| Plan the next addition | [Roadmap](docs/ROADMAP.md) |

The root files run directly on GitHub Pages. To preview locally, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/). Run `python3 docs/check_site.py` for the static checks.
