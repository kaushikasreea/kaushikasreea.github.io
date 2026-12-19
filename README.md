# Kaushika Sree A

**Senior Design Verification Engineer** at Edveon Technologies · Chennai, India

I verify ASIC and SoC designs using SystemVerilog, UVM and formal methods. At Edveon, I lead functional verification of APB-connected blocks in a SoC security subsystem.

A register can read back the value I wrote even when the block ignores it. I pair UVM register sequences with assertions to check both the stored value and the behavior it should trigger.

[Portfolio](https://dvdeck.io/kaushika/) · [Verification projects](https://dvdeck.io/kaushika/#projects) · [LinkedIn](https://www.linkedin.com/in/kaushika-sree-a-71639411a/)

## Selected verification work

| Design | Verification question | How I check it |
| --- | --- | --- |
| Automotive power ICs | How does the regulator respond when voltage drops or current spikes? | I inject faults into mixed-signal models and trace the response through the RTL. |
| Battery management systems | Can a self-test fault reach the safety logic? | I combine constrained-random simulation with formal connectivity checks in JasperGold. |
| Die-to-die interfaces | How do timing and control logic interact across dies? | I use directed and randomized SystemVerilog tests on a Bunch of Wires (BoW) link. |

## How I debug

When a regression fails, I trace the waveform back to the first point where the observed behavior differs from the specification. I work with the RTL and modeling teams to isolate the cause, then use assertions and coverage to check the fix.

**Languages and methods** · SystemVerilog, Verilog, C, UVM, UVM RAL, SVA  
**Tools** · JasperGold, QuestaSim, SimVision, vManager, Git
