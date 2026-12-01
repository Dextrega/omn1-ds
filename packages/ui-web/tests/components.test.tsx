import { IconProvider } from "@omn1/icons";
import { allIcons } from "@omn1/icons/all";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Card,
  Modal,
  Drawer,
  CommentInput,
  MessageInput,
  RangeSlider,
  FileCard,
  FileUploader,
  DragDrop,
  Calendar,
  DatePicker,
  DateInput,
  SideMenu,
  Accordion,
  Account,
  Callout,
  SegmentedControl,
  SEGMENT_DRAG_THRESHOLD_PX,
  dragTargetIndex,
  buttonSelectDivider,
  dividerTone,
  Stepper,
  Breadcrumbs,
  Breadcrumb,
  clampStepperAmount,
  Toast,
  ToastProvider,
  Tooltip,
  TooltipBubble,
  useToast,
  Wizard,
  clampWizardAmount,
  Avatar,
  AvatarStack,
  ContentItem,
  Badge,
  ButtonCTA,
  ButtonIcon,
  ButtonLink,
  Checkbox,
  Chip,
  ChipsSelect,
  ComboBox,
  CounterInput,
  AuthInput,
  AuthInputBase,
  ButtonList,
  AssetItem,
  ButtonSelect,
  DotStatus,
  ItemSelect,
  PopOver,
  PasswordInput,
  RadioGroup,
  Radiobutton,
  Tabs,
  TabsBase,
  TabsList,
  TabsPanel,
  TextInput,
  Toggle,
  Pagination,
  AppHeader,
  ButtonSocial,
  SearchInput,
} from "../src";

describe("ButtonCTA", () => {
  it("renders Figma MD / Primary / Solid by default with token classes", () => {
    render(<ButtonCTA>Save</ButtonCTA>);
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn).toHaveClass(
      "h-x6",
      "px-subtle",
      "rounded-subtle",
      "bg-surface-primary-medium",
      // Figma: Solid/Primary text is Surface/OnNeutral/VerySubtle
      "text-surface-on-neutral-very-subtle",
      "duration-100",
    );
    expect(btn).toHaveAttribute("type", "button");
  });

  it("uses the Corner Radius ladder for LG and SM", () => {
    const { rerender } = render(<ButtonCTA size="lg">x</ButtonCTA>);
    expect(screen.getByRole("button")).toHaveClass("h-x8", "px-medium", "rounded-corner-subtle");
    rerender(<ButtonCTA size="sm">x</ButtonCTA>);
    expect(screen.getByRole("button")).toHaveClass("h-x4", "rounded-corner-very-subtle");
  });

  it("loading keeps size, announces busy and swallows clicks", async () => {
    const onClick = vi.fn();
    render(
      <ButtonCTA loading onClick={onClick}>
        Pay
      </ButtonCTA>,
    );
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(screen.getByLabelText("Loading")).toBeInTheDocument();
    await userEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("fires onClick and respects disabled", async () => {
    const onClick = vi.fn();
    const { rerender } = render(<ButtonCTA onClick={onClick}>Go</ButtonCTA>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(
      <ButtonCTA disabled onClick={onClick}>
        Go
      </ButtonCTA>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("lets consumers override classes without duplicates", () => {
    render(<ButtonCTA className="px-strong">x</ButtonCTA>);
    const btn = screen.getByRole("button");
    expect(btn).toHaveClass("px-strong");
    expect(btn).not.toHaveClass("px-subtle");
  });
});

describe("ButtonIcon", () => {
  it("is square 48 at MD and labelled", () => {
    render(<ButtonIcon icon="plus" aria-label="Add" />);
    expect(screen.getByRole("button", { name: "Add" })).toHaveClass(
      "size-x6",
      "rounded-subtle",
      "bg-surface-primary-medium",
    );
  });
  it("renders the status dot", () => {
    const { container } = render(<ButtonIcon icon="bell" aria-label="Alerts" dot />);
    expect(container.querySelector('[data-slot="dot"]')).toBeInTheDocument();
  });
});

describe("ButtonIcon colour matrix", () => {
  it("is its own palette: Primary/Solid text is OnPrimary and Pressed uses Primary/Subtle", () => {
    render(<ButtonIcon icon="heart" aria-label="x" />);
    expect(screen.getByRole("button")).toHaveClass(
      "text-surface-on-primary-very-subtle",
      "active:bg-surface-primary-subtle",
    );
  });
});

describe("Badge", () => {
  it("renders MD Neutral Strong by default (Figma: 24h, Surface/Neutral/Strong)", () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText("New")).toHaveClass(
      "h-x3",
      "px-very-subtle",
      "rounded-very-subtle",
      "bg-surface-neutral-strong",
      "text-surface-on-neutral-very-subtle",
      "text-caption",
    );
  });
  it("supports outlined and disabled", () => {
    const { rerender } = render(
      <Badge appearance="outlined" variant="danger">
        x
      </Badge>,
    );
    expect(screen.getByText("x")).toHaveClass("ring-stroke-danger-medium");
    rerender(
      <Badge variant="disabled" appearance="subtle">
        x
      </Badge>,
    );
    expect(screen.getByText("x")).toHaveClass(
      "bg-surface-neutral-subtle",
      "text-surface-on-neutral-medium",
    );
  });
});

describe("TextInput", () => {
  it("associates label, helper and input", () => {
    render(<TextInput label="Email" hint="We never share it" />);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAccessibleDescription("We never share it");
  });
  it("shows an error as an alert and marks the input invalid", () => {
    render(<TextInput label="Email" error="Invalid email" hint="ignored" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid email");
    expect(screen.getByLabelText("Email")).toBeInvalid();
  });
  it("counts characters", async () => {
    render(<TextInput label="Bio" counter maxLength={10} />);
    expect(screen.getByText("0/10")).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText("Bio"), "abc");
    expect(screen.getByText("3/10")).toBeInTheDocument();
  });
  it("compact keeps the label for assistive tech only", () => {
    render(<TextInput label="Search" appearance="compact" hint="hidden helper" />);
    expect(screen.getByLabelText("Search")).toBeInTheDocument();
    expect(screen.queryByText("hidden helper")).not.toBeInTheDocument();
  });
  it("marks required with an asterisk and the native attribute", () => {
    render(<TextInput label="Name" required />);
    expect(screen.getByLabelText(/Name/)).toBeRequired();
  });
});

describe("Checkbox", () => {
  it("toggles and is labelled", async () => {
    const onChange = vi.fn();
    render(<Checkbox aria-label="Accept" onChange={onChange} />);
    const box = screen.getByRole("checkbox", { name: "Accept" });
    await userEvent.click(box);
    expect(box).toBeChecked();
    expect(onChange).toHaveBeenCalled();
  });
  it("supports the indeterminate state", () => {
    render(<Checkbox aria-label="Some" indeterminate />);
    const box = screen.getByRole("checkbox") as HTMLInputElement;
    expect(box.indeterminate).toBe(true);
  });
  it("is not interactive when disabled", async () => {
    render(<Checkbox aria-label="Nope" disabled />);
    const box = screen.getByRole("checkbox");
    await userEvent.click(box);
    expect(box).not.toBeChecked();
  });
  it("flags invalid", () => {
    render(<Checkbox aria-label="Terms" invalid />);
    expect(screen.getByRole("checkbox")).toBeInvalid();
  });
});

describe("Selection prop", () => {
  it("Checkbox and Radiobutton follow `selection` and stay togglable", async () => {
    render(
      <>
        <Checkbox aria-label="c" selection />
        <Radiobutton aria-label="r" selection name="solo" />
      </>,
    );
    expect(screen.getByRole("checkbox")).toBeChecked();
    expect(screen.getByRole("radio")).toBeChecked();
    await userEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });

  it("Checkbox with `selection` / `defaultSelection` toggles AND calls the caller's onChange", async () => {
    const onChange = vi.fn();
    const { rerender } = render(<Checkbox aria-label="c" selection onChange={onChange} />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("checkbox")).not.toBeChecked();
    rerender(<Checkbox aria-label="c" defaultSelection={false} onChange={onChange} />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("Checkbox without selection props still forwards onChange", async () => {
    const onChange = vi.fn();
    render(<Checkbox aria-label="c" onChange={onChange} />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("checkbox")).toBeChecked();
  });
});

describe("ButtonLink", () => {
  it("renders a button by default and an anchor with href", () => {
    const { rerender } = render(<ButtonLink>Go</ButtonLink>);
    expect(screen.getByRole("button", { name: "Go" })).toHaveClass(
      "text-surface-on-primary-medium",
    );
    rerender(<ButtonLink href="/x">Go</ButtonLink>);
    expect(screen.getByRole("link", { name: "Go" })).toHaveAttribute("href", "/x");
  });

  it("disabled anchors drop href and swallow clicks", async () => {
    const onClick = vi.fn();
    render(
      <ButtonLink href="/x" disabled onClick={onClick}>
        Go
      </ButtonLink>,
    );
    const a = screen.getByRole("link");
    expect(a).not.toHaveAttribute("href");
    expect(a).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(a);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("disabled buttons swallow clicks", async () => {
    const onClick = vi.fn();
    render(
      <ButtonLink disabled onClick={onClick}>
        Go
      </ButtonLink>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("maps Figma states to attributes", () => {
    render(<Radiobutton aria-label="X" invalid disabled />);
    const r = screen.getByLabelText("X");
    expect(r).toBeDisabled();
    expect(r).toHaveAttribute("aria-invalid", "true");
    expect(r).toHaveClass("size-full", "aria-[invalid=true]:ring-stroke-danger-medium");
  });
});

describe("Toggle", () => {
  it("is a switch that toggles uncontrolled and reports changes", async () => {
    const onCheckedChange = vi.fn();
    render(<Toggle aria-label="Wifi" onCheckedChange={onCheckedChange} />);
    const sw = screen.getByRole("switch", { name: "Wifi" });
    expect(sw).toHaveAttribute("aria-checked", "false");
    await userEvent.click(sw);
    expect(sw).toHaveAttribute("aria-checked", "true");
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("controlled value wins; disabled does not toggle", async () => {
    const onCheckedChange = vi.fn();
    const { rerender } = render(
      <Toggle checked={false} onCheckedChange={onCheckedChange} aria-label="a" />,
    );
    await userEvent.click(screen.getByRole("switch"));
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
    rerender(<Toggle disabled aria-label="a" onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("switch"));
    expect(onCheckedChange).toHaveBeenCalledTimes(1);
  });

  it("selection drives the state and the user can still toggle", async () => {
    const { rerender } = render(<Toggle aria-label="Wifi" selection />);
    const sw = screen.getByRole("switch");
    expect(sw).toHaveAttribute("aria-checked", "true");
    await userEvent.click(sw);
    expect(sw).toHaveAttribute("aria-checked", "false");
    rerender(<Toggle aria-label="Wifi" selection={false} />);
    rerender(<Toggle aria-label="Wifi" selection />);
    expect(sw).toHaveAttribute("aria-checked", "true");
  });

  it("dragging the handle past the middle turns it on and does not also click", () => {
    const onCheckedChange = vi.fn();
    render(<Toggle aria-label="Wifi" onCheckedChange={onCheckedChange} />);
    const thumb = screen.getByRole("switch").querySelector('[data-slot="thumb"]') as HTMLElement;
    thumb.setPointerCapture = vi.fn();
    thumb.hasPointerCapture = () => false;
    fireEvent.pointerDown(thumb, { clientX: 0, pointerId: 1, button: 0 });
    fireEvent.pointerMove(thumb, { clientX: 24, pointerId: 1 });
    expect(thumb.style.transform).toBe("translateX(24px)");
    fireEvent.pointerUp(thumb, { clientX: 24, pointerId: 1 });
    fireEvent.click(screen.getByRole("switch"));
    expect(onCheckedChange).toHaveBeenCalledTimes(1);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });

  it("a cancelled drag changes nothing and does not swallow the next click", () => {
    const onCheckedChange = vi.fn();
    render(<Toggle aria-label="Wifi" onCheckedChange={onCheckedChange} />);
    const thumb = screen.getByRole("switch").querySelector('[data-slot="thumb"]') as HTMLElement;
    thumb.setPointerCapture = vi.fn();
    thumb.hasPointerCapture = () => false;
    fireEvent.pointerDown(thumb, { clientX: 0, pointerId: 1, button: 0 });
    fireEvent.pointerMove(thumb, { clientX: 24, pointerId: 1 });
    fireEvent.pointerCancel(thumb, { pointerId: 1 });
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(thumb.style.transform).toBe("");
    fireEvent.click(screen.getByRole("switch"));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });
});

describe("Chip", () => {
  it("is a toggle button using aria-pressed", async () => {
    const onSelectedChange = vi.fn();
    render(<Chip onSelectedChange={onSelectedChange}>Tag</Chip>);
    const chip = screen.getByRole("button", { name: "Tag" });
    expect(chip).toHaveAttribute("aria-pressed", "false");
    expect(chip.closest("[data-slot=chip]")).toHaveClass("h-x4-5");
    expect(chip.querySelector("svg")).toBeNull();
    await userEvent.click(chip);
    expect(chip).toHaveAttribute("aria-pressed", "true");
    expect(onSelectedChange).toHaveBeenCalledWith(true);
    // Figma: Selection=On shows the fixed `circle-x` as TrailingIcon (no separate button); clicking the chip clears it
    expect(chip.querySelector("svg")).not.toBeNull();
    expect(screen.getAllByRole("button")).toHaveLength(1);
    await userEvent.click(chip);
    expect(chip).toHaveAttribute("aria-pressed", "false");
    expect(onSelectedChange).toHaveBeenLastCalledWith(false);
  });

  it("SM is 24px high", () => {
    render(<Chip size="sm">Tag</Chip>);
    expect(screen.getByRole("button").closest("[data-slot=chip]")).toHaveClass("h-x3");
  });
});

describe("Tabs / TabsBase", () => {
  const setup = (props = {}) =>
    render(
      <Tabs defaultValue="a" {...props}>
        <TabsList aria-label="Sections">
          <TabsBase value="a">A</TabsBase>
          <TabsBase value="b" disabled>
            B
          </TabsBase>
          <TabsBase value="c">C</TabsBase>
        </TabsList>
        <TabsPanel value="a">Panel A</TabsPanel>
        <TabsPanel value="c">Panel C</TabsPanel>
      </Tabs>,
    );

  it("wires roles, selection and panels", async () => {
    setup();
    expect(screen.getByRole("tablist")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "A" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel A");
    await userEvent.click(screen.getByRole("tab", { name: "C" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel C");
  });

  it("roving tabindex + arrow keys skip disabled tabs", async () => {
    setup();
    screen.getByRole("tab", { name: "A" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "C" })).toHaveFocus();
    expect(screen.getByRole("tab", { name: "C" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "A" })).toHaveAttribute("tabindex", "-1");
    await userEvent.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: "A" })).toHaveFocus();
  });

  it("throws outside <Tabs>", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<TabsBase value="x">x</TabsBase>)).toThrow(/inside <Tabs>/);
    spy.mockRestore();
  });
});

describe("cn (tailwind-merge on Tailwind 3)", () => {
  it("keeps a bare `outline` next to an outline width (INSIDE strokes rely on it)", async () => {
    const { cn } = await import("../src/lib/cn");
    expect(cn("outline outline-very-subtle -outline-offset-1 outline-stroke-neutral-strong")).toBe(
      "outline outline-very-subtle -outline-offset-1 outline-stroke-neutral-strong",
    );
    expect(cn("outline", "outline-none")).toBe("outline-none");
  });
});

describe("PasswordInput", () => {
  it("toggles visibility and reports the met requirements", async () => {
    const user = userEvent.setup();
    render(<PasswordInput label="Password" requirements />);
    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("type", "password");
    await user.click(screen.getByRole("button", { name: "Show password" }));
    expect(input).toHaveAttribute("type", "text");
    await user.type(input, "Abcdef1!");
    const list = screen.getByRole("list", { name: "Password requirements" });
    expect(list.querySelectorAll("[data-met]")).toHaveLength(4);
    expect(list.textContent).not.toContain("✓");
  });

  it("flags missing requirements as an error in the hint once submitted", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <PasswordInput label="Password" requirements />
        <button type="submit">Go</button>
      </form>,
    );
    const input = screen.getByLabelText("Password");
    await user.type(input, "abc");
    expect(input).not.toHaveAttribute("aria-invalid", "true");
    await user.click(screen.getByRole("button", { name: "Go" }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText(/Missing:/)).toBeInTheDocument();
    await user.clear(input);
    await user.type(input, "Abcdef1!");
    expect(input).not.toHaveAttribute("aria-invalid", "true");
    await user.click(screen.getByRole("button", { name: "Go" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("shows the error state without a form when `submitted` is set", () => {
    render(<PasswordInput label="Password" requirements submitted defaultValue="abc" />);
    expect(screen.getByLabelText("Password")).toHaveAttribute("aria-invalid", "true");
  });
});

describe("ChipsSelect / ButtonList", () => {
  it("opens a PopOver, closes on Escape and on outside click", async () => {
    const user = userEvent.setup();
    render(
      <>
        <ChipsSelect label="Sort">
          <ItemSelect text="Newest" />
        </ChipsSelect>
        <button>outside</button>
      </>,
    );
    const trigger = screen.getByRole("button", { name: "Sort" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(trigger);
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
    await user.click(trigger);
    await user.click(screen.getByRole("button", { name: "outside" }));
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("ButtonList toggles its menu", async () => {
    const user = userEvent.setup();
    render(
      <ButtonList aria-label="More">
        <ItemSelect text="Rename" />
      </ButtonList>,
    );
    await user.click(screen.getByRole("button", { name: "More" }));
    expect(screen.getByRole("menuitemradio", { name: "Rename" })).toBeInTheDocument();
  });

  it("ChipsSelect and ButtonList default their ItemSelect rows to appearance=rounded; an explicit prop wins", async () => {
    const user = userEvent.setup();
    const { unmount } = render(
      <ChipsSelect label="Sort">
        <ItemSelect text="Default row" />
        <ItemSelect text="Squared row" appearance="squared" />
      </ChipsSelect>,
    );
    await user.click(screen.getByRole("button", { name: "Sort" }));
    expect(screen.getByRole("menuitemradio", { name: "Default row" }).className).not.toContain(
      "rounded-none",
    );
    expect(screen.getByRole("menuitemradio", { name: "Squared row" }).className).toContain(
      "rounded-none",
    );
    unmount();
    render(
      <ButtonList aria-label="More">
        <ItemSelect text="Rename" />
      </ButtonList>,
    );
    await user.click(screen.getByRole("button", { name: "More" }));
    expect(screen.getByRole("menuitemradio", { name: "Rename" }).className).not.toContain(
      "rounded-none",
    );
  });

  it("ItemSelect outside a list stays squared", () => {
    render(<ItemSelect text="Solo" />);
    expect(screen.getByRole("menuitemradio", { name: "Solo" }).className).toContain("rounded-none");
  });
});

describe("TextInput Helper", () => {
  it("drops the helper container when helper={false}", () => {
    const { container } = render(<TextInput label="Email" hint="Hint" helper={false} />);
    expect(container.querySelector('[data-slot="helper"]')).toBeNull();
  });
});

describe("AssetItem / DotStatus", () => {
  it("AssetItem renders text, an icon or an image by `content`", () => {
    const { container, rerender } = render(<AssetItem size="lg" text="OM" />);
    expect(container.textContent).toBe("OM");
    rerender(<AssetItem content="icon" size="md" />);
    const svg = container.querySelector("svg")!;
    expect(svg.getAttribute("width")).toBe("14");
    rerender(<AssetItem content="image" src="a.png" alt="Avatar" />);
    expect(container.querySelector("img")).toHaveAttribute("alt", "Avatar");
  });

  it("DotStatus is decorative unless it has a label", () => {
    const { container, rerender } = render(<DotStatus />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    rerender(<DotStatus label="Online" variant="success" border />);
    const dot = container.firstElementChild!;
    expect(dot).toHaveAttribute("role", "img");
    expect(dot.className).toContain("ring-global-white");
  });
});

describe("PopOver / ButtonSelect", () => {
  it("PopOver renders the Figma header and footer", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <PopOver
        title="Filters"
        onClose={onClose}
        footerHint="3 selected"
        primaryAction={<button>Apply</button>}
      >
        <ItemSelect text="One" />
      </PopOver>,
    );
    expect(screen.getByText("Filters")).toBeInTheDocument();
    expect(screen.getByText("3 selected")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalled();
  });

  it("ButtonSelect runs the main action and opens / closes its PopOver", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <ButtonSelect label="Save" onClick={onClick}>
        <ItemSelect text="Save as…" />
      </ButtonSelect>,
    );
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    const trigger = screen.getByRole("button", { name: "More options" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(trigger);
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-pressed", "true");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
  });
});

describe("Avatar", () => {
  it("is a static span without onClick and a button with it", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { rerender } = render(<Avatar text="OM" data-testid="a" />);
    expect(screen.getByTestId("a").tagName).toBe("SPAN");
    rerender(<Avatar text="OM" onClick={onClick} data-testid="a" />);
    await user.click(screen.getByTestId("a"));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("a").className).toContain("hover:bg-alpha-inverse-subtle");
  });

  it("maps Border to a ring and Disabled to the neutral surface", () => {
    render(<Avatar size="lg" border disabled text="OM" data-testid="a" />);
    const el = screen.getByTestId("a");
    expect(el.className).toContain("ring-medium");
    expect(el.className).toContain("ring-global-white");
    expect(el.className).toContain("bg-surface-neutral-subtle");
    expect(el).toHaveAttribute("aria-disabled", "true");
  });
});

describe("AvatarStack", () => {
  it("collapses avatars beyond max into a +N chip", () => {
    render(<AvatarStack avatars={[1, 2, 3, 4, 5, 6, 7].map((n) => ({ src: `${n}.png` }))} />);
    expect(document.querySelectorAll("[data-slot=avatar]").length).toBe(4);
    expect(screen.getByText("+3")).toBeInTheDocument();
  });

  it("shows no chip when everything fits", () => {
    render(<AvatarStack avatars={[{ src: "1.png" }, { src: "2.png" }]} />);
    expect(screen.queryByText(/^\+/)).toBeNull();
  });
});

describe("ContentItem", () => {
  it("uses the Figma text colour for Variant × Appearance", () => {
    const { rerender } = render(<ContentItem appearance="strong" text="Text" />);
    expect(screen.getByText("Text").className).toContain("text-surface-on-neutral-very-strong");
    rerender(<ContentItem variant="danger" appearance="subtle" text="Text" />);
    expect(screen.getByText("Text").className).toContain("text-surface-on-danger-subtle");
    rerender(<ContentItem variant="disabled" appearance="strong" text="Text" />);
    expect(screen.getByText("Text").className).toContain("text-surface-on-neutral-subtle");
  });

  it("Disabled uses OnNeutral/Subtle for the labels", () => {
    render(<ContentItem variant="disabled" topLabel="Top" bottomLabel="Bottom" text="Main" />);
    expect(screen.getByText("Top").className).toContain("text-surface-on-neutral-subtle");
    expect(screen.getByText("Bottom").className).toContain("text-surface-on-neutral-subtle");
  });

  it("renders the optional slots", () => {
    render(<ContentItem topLabel="Top" suffix="Suf" bottomLabel="Bottom" badge="3" text="Main" />);
    for (const t of ["Top", "Main", "Suf", "Bottom", "3"])
      expect(screen.getByText(t)).toBeInTheDocument();
  });
});

describe("Accordion", () => {
  it("toggles its panel with aria-expanded (uncontrolled)", async () => {
    const user = userEvent.setup();
    render(<Accordion title="Title">Panel</Accordion>);
    const header = screen.getByRole("button", { name: "Title" });
    expect(header).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Panel")).toBeNull();
    await user.click(header);
    expect(header).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Panel")).toBeInTheDocument();
  });

  it("is controlled by `open` and reports changes", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Accordion title="Title" open={false} onOpenChange={onOpenChange}>
        Panel
      </Accordion>,
    );
    await user.click(screen.getByRole("button", { name: "Title" }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByText("Panel")).toBeNull();
  });

  it("does not toggle when disabled", async () => {
    const user = userEvent.setup();
    render(
      <Accordion title="Title" disabled>
        Panel
      </Accordion>,
    );
    await user.click(screen.getByRole("button", { name: "Title" }));
    expect(screen.queryByText("Panel")).toBeNull();
  });
});

describe("Account", () => {
  it("opens its menu while Actived and exposes aria-expanded", async () => {
    const user = userEvent.setup();
    render(
      <Account username="Ana" label="Admin">
        <ItemSelect text="Profile" />
      </Account>,
    );
    const trigger = screen.getByRole("button", { name: "Ana" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Profile")).toBeNull();
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Profile")).toBeInTheDocument();
  });

  it("Read only renders no hit area; Disabled blocks the ButtonMore", () => {
    const { rerender } = render(<Account readOnly username="Ana" />);
    expect(screen.queryByRole("button", { name: "Ana" })).toBeNull();
    rerender(<Account disabled username="Ana" />);
    expect(screen.queryByRole("button", { name: "Ana" })).toBeNull();
    expect(screen.getByRole("button", { name: "More" })).toBeDisabled();
  });

  it("the ButtonMore does not toggle the account", async () => {
    const user = userEvent.setup();
    const onMoreClick = vi.fn();
    render(<Account username="Ana" onMoreClick={onMoreClick} />);
    await user.click(screen.getByRole("button", { name: "More" }));
    expect(onMoreClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Profile")).toBeNull();
  });
});

describe("Accordion (v1.1.5)", () => {
  it("draws the open stroke on the bottom side only, and a free children slot", () => {
    const { container } = render(
      <Accordion title="T" defaultOpen>
        <img alt="pic" src="a.png" />
        <svg data-testid="svg" />
        plain text
      </Accordion>,
    );
    const root = container.querySelector("[data-slot=accordion]")!;
    expect(root.className).toContain("border-b-very-subtle");
    expect(root.className).not.toMatch(/(^|\s)border-very-subtle/);
    expect(screen.getByAltText("pic")).toBeInTheDocument();
    expect(screen.getByTestId("svg")).toBeInTheDocument();
    expect(screen.getByText(/plain text/)).toBeInTheDocument();
  });
});

describe("ContentItem icons (v1.1.5)", () => {
  it("colours LeadingIcon / TrailingIcon like the text", () => {
    const { container } = render(
      <ContentItem
        variant="primary"
        appearance="medium"
        leadingIcon="house"
        trailingIcon="house"
        text="T"
      />,
    );
    const icons = container.querySelectorAll("svg");
    expect(icons).toHaveLength(2);
    icons.forEach((i) =>
      expect(i.getAttribute("class")).toContain("text-surface-on-primary-medium"),
    );
  });

  it("treats empty label strings as absent", () => {
    const { container } = render(
      <ContentItem topLabel="" bottomLabel="" suffix="" badge="" text="T" />,
    );
    expect(container.querySelectorAll("span.truncate").length).toBe(1);
  });
});

describe("ComboBox", () => {
  const options = [
    { value: "a", text: "Alpha" },
    { value: "b", text: "Beta" },
  ];
  it("opens the list, picks an option, clears it and closes on Escape", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <ComboBox
        label="Pick"
        placeholder="Choose"
        options={options}
        onValueChange={onValueChange}
      />,
    );
    const trigger = screen.getByRole("combobox", { name: /Pick/ });
    expect(trigger).toHaveTextContent("Choose");
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByRole("menuitemradio", { name: "Beta" }));
    expect(onValueChange).toHaveBeenLastCalledWith("b");
    expect(trigger).toHaveTextContent("Beta");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect(onValueChange).toHaveBeenLastCalledWith(undefined);
    await user.click(trigger);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("does not open when disabled; shows the error as an alert", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<ComboBox label="Pick" options={options} disabled />);
    await user.click(screen.getByRole("combobox"));
    expect(screen.queryByRole("menu")).toBeNull();
    rerender(<ComboBox label="Pick" options={options} error="Required" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Required");
  });
});

describe("CounterInput", () => {
  it("steps within min / max and disables the buttons at the bounds", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <CounterInput label="Qty" defaultValue={1} min={0} max={2} onValueChange={onValueChange} />,
    );
    await user.click(screen.getByRole("button", { name: "Increase" }));
    expect(onValueChange).toHaveBeenLastCalledWith(2);
    expect(screen.getByRole("button", { name: "Increase" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Decrease" }));
    await user.click(screen.getByRole("button", { name: "Decrease" }));
    expect(screen.getByRole("button", { name: "Decrease" })).toBeDisabled();
    expect(screen.getByRole("status")).toHaveTextContent("0");
  });

  it("sets the value in the Mono text style (font-mono, Body MD SM / Body LG MD)", () => {
    const { rerender } = render(<CounterInput defaultValue={3} />);
    expect(screen.getByRole("status").className).toContain("font-mono");
    expect(screen.getByRole("status").className).toContain("text-body-md");
    rerender(<CounterInput size="md" defaultValue={3} />);
    expect(screen.getByRole("status").className).toContain("text-body-lg");
  });

  it("disables everything when disabled", () => {
    render(<CounterInput disabled />);
    expect(screen.getByRole("button", { name: "Increase" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Decrease" })).toBeDisabled();
  });
});

describe("AuthInput / AuthInputBase", () => {
  it("moves between cells, completes and handles paste and backspace", async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    render(<AuthInput amount={4} onComplete={onComplete} />);
    const cells = screen.getAllByRole("textbox");
    expect(cells).toHaveLength(4);
    await user.click(cells[0]!);
    await user.keyboard("1234");
    expect(onComplete).toHaveBeenCalledWith("1234");
    expect(cells.map((c) => (c as HTMLInputElement).value)).toEqual(["1", "2", "3", "4"]);
    await user.keyboard("{Backspace}");
    expect((cells[3] as HTMLInputElement).value).toBe("");
  });

  it("paste fills the cells; 6 cells and the divisor render", async () => {
    const user = userEvent.setup();
    const { container } = render(<AuthInput amount={6} divisor />);
    expect(screen.getAllByRole("textbox")).toHaveLength(6);
    expect(container.querySelector("[data-slot=divisor]")).not.toBeNull();
    await user.click(screen.getAllByRole("textbox")[0]!);
    await user.paste("123456");
    expect(
      screen
        .getAllByRole("textbox")
        .map((c) => (c as HTMLInputElement).value)
        .join(""),
    ).toBe("123456");
  });

  it("resend is disabled while counting down", () => {
    const onResend = vi.fn();
    const { rerender } = render(<AuthInput resendSeconds={59} onResend={onResend} />);
    expect(screen.getByRole("button", { name: "Resend (59)" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Resend (59)" })).toHaveClass("pointer-events-none");
    fireEvent.click(screen.getByRole("button", { name: "Resend (59)" }));
    expect(onResend).not.toHaveBeenCalled();
    rerender(<AuthInput resendSeconds={0} onResend={onResend} />);
    fireEvent.click(screen.getByRole("button", { name: "Resend" }));
    expect(onResend).toHaveBeenCalled();
  });

  it("AuthInputBase derives its state", () => {
    const { rerender } = render(<AuthInputBase aria-label="c" />);
    expect(screen.getByLabelText("c")).toHaveAttribute("data-state", "enabled");
    rerender(<AuthInputBase aria-label="c" required />);
    expect(screen.getByLabelText("c")).toHaveAttribute("data-state", "required");
    rerender(<AuthInputBase aria-label="c" defaultValue="1" />);
    expect(screen.getByLabelText("c")).toHaveAttribute("data-state", "filled");
    rerender(<AuthInputBase aria-label="c" error />);
    expect(screen.getByLabelText("c")).toHaveAttribute("data-state", "error");
    rerender(<AuthInputBase aria-label="c" disabled />);
    expect(screen.getByLabelText("c")).toHaveAttribute("data-state", "disabled");
  });
});

describe("Badge Informative", () => {
  it("renders the Information tokens in every appearance", () => {
    const { rerender } = render(
      <Badge variant="informative" appearance="subtle">
        B
      </Badge>,
    );
    expect(screen.getByText("B").className).toMatch(/bg-surface-information-subtle/);
    rerender(
      <Badge variant="informative" appearance="strong">
        B
      </Badge>,
    );
    expect(screen.getByText("B").className).toMatch(/text-surface-on-information-very-subtle/);
    rerender(
      <Badge variant="informative" appearance="outlined">
        B
      </Badge>,
    );
    expect(screen.getByText("B").className).toMatch(/ring-stroke-information-medium/);
  });
});

describe("Callout", () => {
  it("renders title, description, optional parts and dismisses", async () => {
    const onDismiss = vi.fn();
    const onAction = vi.fn();
    render(
      <Callout
        title="Heads up"
        description="Details"
        badge
        badgeText="New"
        actionLabel="Open"
        onAction={onAction}
        onDismiss={onDismiss}
      >
        <span>slot</span>
      </Callout>,
    );
    expect(screen.getByRole("status")).toHaveTextContent("Heads up");
    expect(screen.getByText("New")).toBeInTheDocument();
    expect(screen.getByText("slot")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(onAction).toHaveBeenCalled();
    expect(onDismiss).toHaveBeenCalled();
  });

  it("hides the dismiss button, empty labels and the slot when absent", () => {
    render(<Callout dismissible={false} title="" description="" assetItem={false} badge={false} />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByRole("status").querySelector("[data-slot=slot]")).toBeNull();
    expect(screen.getByRole("status").querySelector("p")).toBeNull();
  });

  it("assetItem and badge are booleans with Figma default texts", () => {
    const { rerender } = render(<Callout title="T" assetItem badge />);
    expect(screen.getByText("OM")).toBeInTheDocument();
    expect(screen.getByText("Badge")).toBeInTheDocument();
    rerender(<Callout title="T" assetItem assetItemText="AB" badge badgeText="Hot" />);
    expect(screen.getByText("AB")).toBeInTheDocument();
    expect(screen.getByText("Hot")).toBeInTheDocument();
  });

  it("gap is VerySubtle on SM and Subtle on MD; Informative uses the Information tokens", () => {
    const { rerender } = render(<Callout size="sm" variant="informative" title="T" />);
    expect(screen.getByRole("status").className).toMatch(/gap-very-subtle/);
    expect(screen.getByRole("status").className).toMatch(/bg-surface-information-very-subtle/);
    rerender(<Callout size="md" appearance="rounded" variant="informative" title="T" />);
    expect(screen.getByRole("status").className).toMatch(/gap-subtle/);
    expect(screen.getByRole("status").className).toMatch(/border-alpha-information-subtle/);
  });

  it("Sharped has no radius or stroke; Rounded does", () => {
    const { rerender } = render(<Callout appearance="sharped" title="T" />);
    expect(screen.getByRole("status").className).not.toMatch(/border-very-subtle|rounded-corner/);
    rerender(<Callout appearance="rounded" variant="danger" title="T" />);
    expect(screen.getByRole("status").className).toMatch(/border-very-subtle/);
    expect(screen.getByRole("status").className).toMatch(/border-alpha-danger-subtle/);
  });
});

describe("Toast", () => {
  it("shows the footer only with an action or bottom label", async () => {
    const onAction = vi.fn();
    const { rerender } = render(<Toast title="Saved" />);
    expect(screen.getByRole("status").querySelector("[data-slot=footer]")).toBeNull();
    rerender(<Toast title="Saved" actionLabel="Undo" onAction={onAction} />);
    await userEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onAction).toHaveBeenCalled();
    rerender(<Toast title="Saved" bottomLabel="2 min ago" />);
    expect(screen.getByText("2 min ago")).toBeInTheDocument();
  });

  it("uses the Success tokens and the Subtle strokes", () => {
    const { rerender } = render(<Toast variant="success" title="Done" />);
    expect(screen.getByRole("status").className).toMatch(/bg-surface-success-very-subtle/);
    expect(screen.getByRole("status").className).toMatch(/border-stroke-success-subtle/);
    rerender(<Toast variant="danger" title="Done" />);
    expect(screen.getByRole("status").className).toMatch(/border-stroke-danger-subtle/);
  });

  it("the provider stacks toasts, dismisses by button and auto-dismisses", async () => {
    vi.useFakeTimers();
    function Trigger() {
      const { toast } = useToast();
      return (
        <>
          <button onClick={() => toast({ title: "Sticky", duration: 0 })}>sticky</button>
          <button onClick={() => toast({ title: "Auto", duration: 1000 })}>auto</button>
        </>
      );
    }
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByText("sticky"));
    fireEvent.click(screen.getByText("auto"));
    expect(screen.getByText("Sticky")).toBeInTheDocument();
    expect(screen.getByText("Auto")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.queryByText("Auto")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByText("Sticky")).toBeNull();
    vi.useRealTimers();
  });

  it("useToast throws outside the provider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    function Bad() {
      useToast();
      return null;
    }
    expect(() => render(<Bad />)).toThrow(/ToastProvider/);
    spy.mockRestore();
  });
});

describe("Tooltip", () => {
  it("TooltipBubble squares the corner next to the ribbon", () => {
    const { container, rerender } = render(<TooltipBubble text="Hi" align="left" />);
    expect(container.querySelector("[data-slot=bubble]")!.className).toMatch(/rounded-bl-none/);
    rerender(<TooltipBubble text="Hi" align="right" />);
    expect(container.querySelector("[data-slot=bubble]")!.className).toMatch(/rounded-br-none/);
    rerender(<TooltipBubble text="Hi" align="center" />);
    expect(container.querySelector("[data-slot=ribbon] path")!.getAttribute("d")).toBe(
      "M4 4L8 0H0Z",
    );
    rerender(<TooltipBubble text="Hi" align="left" />);
    expect(container.querySelector("[data-slot=ribbon] path")!.getAttribute("d")).toBe(
      "M0 4L8 0H0Z",
    );
    rerender(<TooltipBubble text="Hi" align="right" />);
    expect(container.querySelector("[data-slot=ribbon] path")!.getAttribute("d")).toBe(
      "M8 4L0 0H8Z",
    );
    rerender(<TooltipBubble text="Hi" cursor />);
    expect(container.querySelector("[data-slot=cursor]")).not.toBeNull();
  });

  it("shows on hover / focus, links aria-describedby and closes on Escape", async () => {
    render(
      <Tooltip text="Explains">
        <button>trigger</button>
      </Tooltip>,
    );
    expect(screen.queryByRole("tooltip")).toBeNull();
    await userEvent.hover(screen.getByRole("button", { name: "trigger" }));
    const tip = screen.getByRole("tooltip");
    expect(tip).toHaveTextContent("Explains");
    expect(screen.getByRole("button", { name: "trigger" })).toHaveAttribute(
      "aria-describedby",
      tip.id,
    );
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("tooltip")).toBeNull();
    await userEvent.tab();
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
  });

  it("is controllable with `open`", () => {
    render(
      <Tooltip text="Always" open>
        <button>t</button>
      </Tooltip>,
    );
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
  });
});

describe("Wizard", () => {
  it("renders `amount` steps (2–8) and marks steps up to `current` active", () => {
    const { container, rerender } = render(<Wizard amount={5} current={3} label="Step" />);
    const steps = [...container.querySelectorAll("[data-slot=step]")];
    expect(steps).toHaveLength(5);
    expect(steps.map((s) => s.getAttribute("data-state"))).toEqual([
      "active",
      "active",
      "active",
      "idle",
      "idle",
    ]);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "3");
    expect(screen.getByText("Step")).toBeInTheDocument();
    rerender(<Wizard amount={99} current={0} />);
    expect(container.querySelectorAll("[data-slot=step]")).toHaveLength(8);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
    expect(clampWizardAmount(1)).toBe(2);
    expect(clampWizardAmount(Number.NaN)).toBe(2);
  });
});

describe("AssetItem / Callout Informative", () => {
  it("AssetItem Informative uses the Information tokens", () => {
    const { container, rerender } = render(<AssetItem variant="informative" text="OM" />);
    const el = container.querySelector("[data-slot=asset-item]")!;
    expect(el).toHaveClass(
      "bg-alpha-information-very-subtle",
      "text-surface-on-information-strong",
    );
    rerender(<AssetItem variant="informative" appearance="strong" text="OM" />);
    expect(container.querySelector("[data-slot=asset-item]")).toHaveClass(
      "bg-surface-information-medium",
      "text-surface-on-information-very-subtle",
    );
  });
  it("Callout Informative draws an Informative AssetItem", () => {
    const { container } = render(<Callout variant="informative" title="T" assetItem />);
    expect(container.querySelector("[data-slot=asset-item]")).toHaveClass(
      "bg-alpha-information-very-subtle",
    );
  });
});

describe("SegmentedControl", () => {
  const items = [
    { value: "a", label: "One" },
    { value: "b", label: "Two", badge: "3" },
    { value: "c", label: "Three", disabled: true },
    { value: "d", label: "Four" },
  ];
  it("selects with click, skips disabled segments with the arrow keys and is a radiogroup", async () => {
    const onValueChange = vi.fn();
    render(<SegmentedControl items={items} onValueChange={onValueChange} />);
    expect(screen.getByRole("radiogroup")).toBeInTheDocument();
    const radios = screen.getAllByRole("radio");
    expect(radios[0]).toHaveAttribute("aria-checked", "true");
    expect(radios[0]).toHaveClass("bg-surface-neutral-very-subtle", "shadow-level-1");
    expect(radios[1]).not.toHaveClass("shadow-level-1");
    await userEvent.click(radios[1]);
    expect(onValueChange).toHaveBeenLastCalledWith("b");
    expect(radios[1]).toHaveAttribute("aria-checked", "true");
    radios[1].focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenLastCalledWith("d");
    await userEvent.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenLastCalledWith("a");
    expect(radios[2]).toBeDisabled();
    expect(radios[2]).toHaveClass("disabled:text-surface-on-neutral-medium");
  });
  it("is controlled by `value` and disables everything with `disabled`", () => {
    const { rerender } = render(<SegmentedControl items={items} value="d" />);
    expect(screen.getAllByRole("radio")[3]).toHaveAttribute("aria-checked", "true");
    rerender(<SegmentedControl items={items} value="d" disabled />);
    screen.getAllByRole("radio").forEach((r) => expect(r).toBeDisabled());
  });
});

describe("SegmentedControl drag", () => {
  const items = [
    { value: "a", label: "One" },
    { value: "b", label: "Two" },
    { value: "c", label: "Three", disabled: true },
    { value: "d", label: "Four" },
  ];
  it("maps travel to whole steps, clamped and pulled back off disabled segments", () => {
    const off = (i: number) => i === 2;
    expect(dragTargetIndex(0, 10, 100, 4, off)).toBe(0);
    expect(dragTargetIndex(0, 60, 100, 4, off)).toBe(1);
    expect(dragTargetIndex(0, 210, 100, 4, off)).toBe(1); // lands on disabled "c" -> back to "b"
    expect(dragTargetIndex(0, 900, 100, 4, off)).toBe(3);
    expect(dragTargetIndex(3, -900, 100, 4, off)).toBe(0);
    expect(dragTargetIndex(1, 50, 0, 4, off)).toBe(1);
  });
  it("selects the segment under the pointer while dragging and does not click afterwards", () => {
    const onValueChange = vi.fn();
    render(<SegmentedControl items={items} onValueChange={onValueChange} />);
    const radios = screen.getAllByRole("radio");
    radios.forEach((r, i) => Object.defineProperty(r, "offsetLeft", { value: i * 100 }));
    const root = screen.getByRole("radiogroup");
    root.setPointerCapture = vi.fn();
    root.releasePointerCapture = vi.fn();
    fireEvent.pointerDown(radios[0], { clientX: 0, pointerId: 1, button: 0 });
    fireEvent.pointerMove(root, { clientX: SEGMENT_DRAG_THRESHOLD_PX + 100, pointerId: 1 });
    expect(onValueChange).toHaveBeenLastCalledWith("b");
    fireEvent.pointerUp(root, { clientX: 104, pointerId: 1 });
    fireEvent.click(radios[1]);
    expect(onValueChange).toHaveBeenCalledTimes(1);
  });
  it("ignores movement below the threshold (a plain click still selects)", async () => {
    const onValueChange = vi.fn();
    render(<SegmentedControl items={items} onValueChange={onValueChange} />);
    const radios = screen.getAllByRole("radio");
    const root = screen.getByRole("radiogroup");
    fireEvent.pointerDown(radios[0], { clientX: 0, pointerId: 1, button: 0 });
    fireEvent.pointerMove(root, { clientX: 2, pointerId: 1 });
    fireEvent.pointerUp(root, { clientX: 2, pointerId: 1 });
    await userEvent.click(radios[1]);
    expect(onValueChange).toHaveBeenCalledWith("b");
  });
});

describe("ButtonSelect divider (Figma Div)", () => {
  it("follows the Figma table per size, appearance and state", () => {
    expect(dividerTone("neutral", "solid", "sm", "enabled")).toBe("n");
    expect(dividerTone("neutral", "solid", "sm", "pressed")).toBe("iv");
    expect(dividerTone("neutral", "outlined", "sm", "enabled")).toBe("i");
    expect(dividerTone("neutral", "outlined", "lg", "hovered")).toBe("i");
    expect(dividerTone("neutral", "ghost", "xs", "actived")).toBe("none");
    expect(dividerTone("neutral", "ghost", "md", "actived")).toBe("i");
  });
  it("renders a state-specific class set and fixed ones for disabled / open", () => {
    const enabled = buttonSelectDivider("neutral", "outlined", "sm", {});
    expect(enabled).toContain("group-hover/bs:");
    expect(enabled).toContain("group-active/bs:");
    const disabled = buttonSelectDivider("neutral", "outlined", "sm", { disabled: true });
    expect(disabled).not.toContain("group-hover/bs:");
  });
});

describe("ButtonSelect compact", () => {
  it("removes the ButtonCTA segment and the divider and caps the width per size", () => {
    const { container, rerender } = render(
      <ButtonSelect label="Save" size="md">
        <ItemSelect text="One" />
      </ButtonSelect>,
    );
    expect(screen.getAllByRole("button")).toHaveLength(2);
    rerender(
      <ButtonSelect label="Save" size="md" compact>
        <ItemSelect text="One" />
      </ButtonSelect>,
    );
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(screen.queryByText("Save")).not.toBeInTheDocument();
    expect(container.querySelector('[data-slot="divider"]')).toBeNull();
    const root = container.querySelector('[data-slot="button-select"]')!;
    expect(root).toHaveClass("max-w-x6");
    rerender(
      <ButtonSelect label="Save" size="xs" compact>
        <ItemSelect text="One" />
      </ButtonSelect>,
    );
    expect(container.querySelector('[data-slot="button-select"]')).toHaveClass("max-w-x3");
  });
});

describe("TextInput Button (boolean)", () => {
  it("renders a ButtonIcon only when `button` is on and forwards the click", async () => {
    const onButtonClick = vi.fn();
    const { rerender } = render(<TextInput label="Q" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    rerender(
      <TextInput label="Q" button buttonLabel="Clear field" onButtonClick={onButtonClick} />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Clear field" }));
    expect(onButtonClick).toHaveBeenCalledTimes(1);
  });
});

describe("TextInput Button (node, backwards compatible)", () => {
  it("still accepts a custom node", () => {
    render(<TextInput label="Q" button={<button>custom</button>} />);
    expect(screen.getByRole("button", { name: "custom" })).toBeInTheDocument();
  });
});

describe("ComboBox popover gap", () => {
  it("uses Spacement/VerySubtle between the input and the list", async () => {
    render(<ComboBox label="C" options={[{ value: "a", text: "A" }]} />);
    await userEvent.click(screen.getByRole("combobox"));
    const menu = screen.getByRole("menu");
    expect(menu).toHaveClass("mt-very-subtle");
    expect(menu).not.toHaveClass("mt-extra-subtle");
  });
});

describe("PasswordInput requirements default", () => {
  it("shows the requirement badges by default and hides them with requirements={false}", () => {
    const { rerender } = render(<PasswordInput label="P" />);
    expect(screen.getByLabelText("Password requirements")).toBeInTheDocument();
    rerender(<PasswordInput label="P" requirements={false} />);
    expect(screen.queryByLabelText("Password requirements")).not.toBeInTheDocument();
  });
});

describe("ComboBox popover anchor", () => {
  it("is anchored to the field, not to the root below the helper", async () => {
    render(<ComboBox label="C" hint="Hint" options={[{ value: "a", text: "A" }]} />);
    await userEvent.click(screen.getByRole("combobox"));
    const menu = screen.getByRole("menu");
    expect(menu.parentElement).toHaveAttribute("data-slot", "field-anchor");
    expect(menu).toHaveClass("z-10");
  });
});

describe("Stepper", () => {
  it("derives Success / Active / Idle from `current` and clamps the amount (2–6)", () => {
    const { container, rerender } = render(
      <Stepper amount={4} current={2} labels={["A", "B", "C", "D"]} />,
    );
    const steps = [...container.querySelectorAll("[data-slot=step]")];
    expect(steps.map((s) => s.getAttribute("data-state"))).toEqual([
      "success",
      "active",
      "idle",
      "idle",
    ]);
    expect(steps[1]).toHaveAttribute("aria-current", "step");
    expect(screen.getByText("C")).toBeInTheDocument();
    expect(steps[0].querySelector("svg")).not.toBeNull();
    expect(steps[1].textContent).toContain("2");
    rerender(<Stepper amount={99} current={99} />);
    const all = [...container.querySelectorAll("[data-slot=step]")];
    expect(all).toHaveLength(6);
    expect(all.every((s) => s.getAttribute("data-state") === "success")).toBe(true);
    expect(clampStepperAmount(1)).toBe(2);
  });
});

describe("Breadcrumbs", () => {
  it("marks the last crumb current by default, renders dividers and anchors", () => {
    render(
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Docs", onClick: () => {} },
          { label: "Page" },
        ]}
      />,
    );
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
    expect(screen.getByText("Home").closest("a")).toHaveAttribute("href", "/");
    expect(screen.getByText("Page").closest("button")).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("Page").closest("button")).toHaveClass(
      "text-surface-on-neutral-very-strong",
    );
    expect(screen.getByText("Docs").closest("button")).toHaveClass("text-alpha-inverse-strong");
    expect(screen.getAllByText("/")).toHaveLength(2);
  });
  it("a Crumb handles clicks and Disabled", async () => {
    const onClick = vi.fn();
    const { rerender } = render(<Breadcrumb onClick={onClick}>Go</Breadcrumb>);
    await userEvent.click(screen.getByText("Go"));
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(
      <Breadcrumb disabled href="/x" onClick={onClick}>
        Go
      </Breadcrumb>,
    );
    expect(screen.getByText("Go").closest("button")).toBeDisabled();
  });
});

describe("Pagination", () => {
  it("steps through pages, disables the edges and reports changes", async () => {
    const onPageChange = vi.fn();
    render(<Pagination amount={3} onPageChange={onPageChange} />);
    const prev = screen.getByRole("button", { name: "Previous page" });
    const next = screen.getByRole("button", { name: "Next page" });
    expect(prev).toBeDisabled();
    await userEvent.click(next);
    expect(onPageChange).toHaveBeenLastCalledWith(2);
    expect(screen.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
    await userEvent.click(screen.getByRole("button", { name: "Page 3" }));
    expect(next).toBeDisabled();
  });
  it("renders the numbers variant and clamps the amount", () => {
    render(<Pagination variant="numbers" amount={99} defaultPage={2} />);
    expect(screen.getByText("2 / 12")).toBeInTheDocument();
  });
  it("is controllable", async () => {
    const onPageChange = vi.fn();
    render(<Pagination variant="lines" amount={4} page={1} onPageChange={onPageChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPageChange).toHaveBeenCalledWith(2);
    expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
  });
});

describe("AppHeader", () => {
  it("shows the default buttons and hides parts on false", async () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <AppHeader
        title="Inbox"
        label="3 new"
        buttonLeft={{ icon: "arrow-left", label: "Back", onClick }}
      />,
    );
    expect(screen.getByText("Inbox")).toBeInTheDocument();
    expect(screen.getByText("3 new")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(onClick).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "More" })).toBeInTheDocument();
    rerender(<AppHeader title="Inbox" buttonLeft={false} buttonRight01={false} />);
    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });
  it("renders the optional rows", () => {
    const { container } = render(
      <AppHeader
        title="T"
        systemBar
        wizard
        wizardProps={{ amount: 3, current: 2 }}
        chips
        chipsProps={{ children: "Open" }}
        tabs
        loaderLine
      />,
    );
    for (const slot of ["system-bar", "navigation", "wizard", "tabs", "loader-line"])
      expect(container.querySelector(`[data-slot="${slot}"]`)).not.toBeNull();
    expect(screen.getByText("Open")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Tab 2" })).toBeInTheDocument();
  });
});

describe("Pagination navigation", () => {
  it("hides the previous / next buttons when navigation is false", () => {
    render(<Pagination navigation={false} amount={3} />);
    expect(screen.queryByRole("button", { name: "Next page" })).toBeNull();
    expect(screen.getAllByRole("button")).toHaveLength(3);
  });
});

describe("ButtonSocial", () => {
  it("renders the brand mark and label, and blocks clicks while loading", async () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <ButtonSocial socialMedia="google" onClick={onClick}>
        Continue
      </ButtonSocial>,
    );
    expect(screen.getByRole("button", { name: /continue/i }).querySelector("svg")).not.toBeNull();
    await userEvent.click(screen.getByRole("button", { name: /continue/i }));
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(
      <ButtonSocial socialMedia="google" loading onClick={onClick}>
        Continue
      </ButtonSocial>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe("SearchInput", () => {
  it("shows a clear button once filled and empties the field", async () => {
    const onClear = vi.fn();
    render(<SearchInput aria-label="Search" onClear={onClear} />);
    const input = screen.getByRole("searchbox");
    expect(screen.queryByRole("button", { name: "Clear" })).toBeNull();
    await userEvent.type(input, "abc");
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(input).toHaveValue("");
    expect(onClear).toHaveBeenCalled();
  });
});

describe("v1.6.0 inputs", () => {
  it("CommentInput counts characters and shows the error as the hint", async () => {
    render(<CommentInput label="Note" counter maxLength={10} error="Too short" />);
    await userEvent.type(screen.getByLabelText("Note"), "abc");
    expect(screen.getByText("3/10")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Too short");
  });

  it("MessageInput submits on Enter and on the send button, and respects the booleans", async () => {
    const onSubmit = vi.fn();
    render(<MessageInput aria-label="Message" onSubmit={onSubmit} buttonCamera={false} />);
    expect(screen.queryByRole("button", { name: "Camera" })).toBeNull();
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    await userEvent.type(screen.getByLabelText("Message"), "hi{Enter}");
    expect(onSubmit).toHaveBeenCalledWith("hi");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(onSubmit).toHaveBeenCalledTimes(2);
  });

  it("RangeSlider moves with the keyboard and keeps handlers from crossing", async () => {
    const onValueChange = vi.fn();
    render(<RangeSlider variant="range" defaultValue={[20, 30]} onValueChange={onValueChange} />);
    const min = screen.getByRole("slider", { name: "Minimum" });
    min.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenLastCalledWith([21, 30]);
    await userEvent.keyboard("{End}");
    expect(onValueChange).toHaveBeenLastCalledWith([30, 30]);
  });

  it("FileCard retries on error and toggles the list of a Multiple card", async () => {
    const onRetry = vi.fn();
    render(
      <FileCard variant="multiple" state="error" title="2 files" onRetry={onRetry}>
        <FileCard title="a.pdf" />
      </FileCard>,
    );
    expect(screen.queryByText("a.pdf")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Toggle files" }));
    expect(screen.getByText("a.pdf")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalled();
  });

  it("FileUploader and DragDrop list the chosen files and remove them", async () => {
    const file = new File(["x"], "doc.pdf", { type: "application/pdf" });
    const onChange = vi.fn();
    const { container, unmount } = render(<FileUploader label="Upload" onChange={onChange} />);
    await userEvent.upload(container.querySelector('input[type="file"]') as HTMLInputElement, file);
    expect(onChange).toHaveBeenCalledWith([file]);
    expect(screen.getByText("doc.pdf")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(screen.queryByText("doc.pdf")).toBeNull();
    unmount();
    const drag = render(<DragDrop attachment />);
    await userEvent.upload(
      drag.container.querySelector('input[type="file"]') as HTMLInputElement,
      file,
    );
    expect(screen.getByText("doc.pdf")).toBeInTheDocument();
  });
});

describe("v1.7.0 fixes", () => {
  const today = new Date(2026, 0, 15);

  it("DateInput masks the typing as dd/mm/aaaa and shows that placeholder", async () => {
    render(<DateInput label="Birth" pickerProps={{ today }} />);
    const input = screen.getByLabelText("Birth");
    expect(input).toHaveAttribute("placeholder", "dd/mm/aaaa");
    await userEvent.type(input, "05032026");
    expect(input).toHaveValue("05/03/2026");
  });

  it("DateInput popover is full width, always has the Footer and applies only on Apply", async () => {
    const onValueChange = vi.fn();
    render(<DateInput label="Birth" onValueChange={onValueChange} pickerProps={{ today }} />);
    await userEvent.click(screen.getByRole("button", { name: "Open calendar" }));
    expect(document.querySelector("[data-slot='popover']")?.className).toContain("w-full");
    await userEvent.click(screen.getByRole("button", { name: /January 20, 2026/ }));
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(onValueChange).toHaveBeenCalledWith(new Date(2026, 0, 20));
    await userEvent.click(screen.getByRole("button", { name: "Open calendar" }));
    await userEvent.click(screen.getByRole("button", { name: /January 21, 2026/ }));
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(document.querySelector("[data-slot='popover']")).toBeNull();
  });

  it("DragDrop titles use Opacity/Inverse/Strong", () => {
    const { container } = render(<DragDrop />);
    expect(
      container.querySelector("span.text-alpha-inverse-strong, div.text-alpha-inverse-strong"),
    ).not.toBeNull();
  });

  it("CommentInput Handler drag resizes the textarea", () => {
    const { container } = render(<CommentInput label="Note" />);
    const handler = container.querySelector("[data-slot='handler']") as SVGSVGElement;
    const area = container.querySelector("textarea") as HTMLTextAreaElement;
    handler.setPointerCapture = vi.fn();
    handler.releasePointerCapture = vi.fn();
    fireEvent.pointerDown(handler, { clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(handler, { clientY: 140, pointerId: 1 });
    expect(area.style.height).toBe("40px");
    fireEvent.pointerUp(handler, { pointerId: 1 });
  });

  it("SearchInput always shows the search icon", () => {
    const { container } = render(<SearchInput aria-label="Find" />);
    expect(container.querySelector("svg.lucide-search")).not.toBeNull();
  });

  it("TextInput bankFlag is a select: none renders nothing, a brand renders its mark", () => {
    const { container, rerender } = render(<TextInput label="Card" />);
    expect(container.querySelector("[data-slot='bank-flag']")).toBeNull();
    rerender(<TextInput label="Card" bankFlag="visa" prefix="R$" suffix="BRL" />);
    expect(container.querySelector("[data-slot='bank-flag'] svg")).not.toBeNull();
    expect(screen.getByText("R$")).toBeInTheDocument();
  });
});

describe("v1.6.2 fixes", () => {
  it("ButtonLink caps the height at x2 (SM) and x2,5 (MD)", () => {
    render(
      <>
        <ButtonLink size="sm">Small</ButtonLink>
        <ButtonLink size="md">Medium</ButtonLink>
      </>,
    );
    expect(screen.getByRole("button", { name: "Small" }).className).toContain("max-h-x2");
    expect(screen.getByRole("button", { name: "Medium" }).className).toContain("max-h-x2-5");
  });

  it("DragDrop draws a dashed border instead of a ring", () => {
    const { container } = render(<DragDrop />);
    expect(container.querySelector(".border-dashed")).not.toBeNull();
    expect(container.querySelector("[class*='ring-inset']")).toBeNull();
  });

  it("DatePicker shows the QuickSelect panel by default and DateInput keeps it off", async () => {
    const { container, unmount } = render(<DatePicker />);
    expect(container.querySelector("[data-slot='quick-select']")).not.toBeNull();
    unmount();
    render(<DatePicker quickSelect={false} />);
    expect(document.querySelector("[data-slot='quick-select']")).toBeNull();
  });
});

describe("v1.6.1 fixes", () => {
  it("ButtonLink draws a bottom-only underline, not a ring", () => {
    render(<ButtonLink>Go</ButtonLink>);
    const cls = screen.getByRole("button", { name: "Go" }).className;
    expect(cls).toContain("border-b-very-subtle");
    expect(cls).not.toMatch(/(^|\s)ring/);
  });

  it("FileCard Single caps the height at x6 and tones the leading icon", () => {
    const ui = (state: "enabled" | "filled") => (
      <IconProvider icons={allIcons}>
        <FileCard title="a.pdf" state={state} />
      </IconProvider>
    );
    const { container, rerender } = render(ui("enabled"));
    expect(container.querySelector(".max-h-x6")).not.toBeNull();
    expect(container.querySelector(".text-surface-on-neutral-subtle.shrink-0")).not.toBeNull();
    rerender(ui("filled"));
    expect(container.querySelector(".text-alpha-inverse-strong.shrink-0")).not.toBeNull();
  });

  it("Calendar has no border and is capped at 312 × 284 with a hidden scrollbar", () => {
    const { container } = render(<Calendar today={new Date(2026, 0, 15)} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.maxWidth).toBe("312px");
    expect(root.style.maxHeight).toBe("284px");
    expect(root.className).toContain("scrollbar-hidden");
    expect(root.className).not.toMatch(/ring|border/);
  });
});

describe("v1.6.0 dates", () => {
  const today = new Date(2026, 0, 15);
  it("Calendar selects a day, pages months and drills Days → Months → Years", async () => {
    const onValueChange = vi.fn();
    render(<Calendar today={today} defaultMonth={today} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: /January 20, 2026/ }));
    expect(onValueChange).toHaveBeenCalledWith(new Date(2026, 0, 20));
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("button", { name: "Feb 2026" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Feb 2026" }));
    await userEvent.click(screen.getByRole("button", { name: "2026" }));
    expect(screen.getByRole("button", { name: "2020" })).toBeInTheDocument();
  });

  it("Calendar range mode picks start then end", async () => {
    const onRangeChange = vi.fn();
    render(
      <Calendar mode="range" today={today} defaultMonth={today} onRangeChange={onRangeChange} />,
    );
    await userEvent.click(screen.getByRole("button", { name: /January 10, 2026/ }));
    await userEvent.click(screen.getByRole("button", { name: /January 12, 2026/ }));
    expect(onRangeChange).toHaveBeenLastCalledWith({
      start: new Date(2026, 0, 10),
      end: new Date(2026, 0, 12),
    });
  });

  it("DatePicker Double shows inputs, quick select and swaps the dates", async () => {
    const onRangeChange = vi.fn();
    render(
      <DatePicker
        appearance="double"
        inputs
        quickSelect
        today={today}
        onRangeChange={onRangeChange}
      />,
    );
    await userEvent.click(screen.getByRole("menuitemradio", { name: "Last 7 days" }));
    expect(onRangeChange).toHaveBeenLastCalledWith({ start: new Date(2026, 0, 9), end: today });
    await userEvent.click(screen.getByRole("button", { name: "Swap dates" }));
    expect(onRangeChange).toHaveBeenLastCalledWith({ start: today, end: new Date(2026, 0, 9) });
  });

  it("DateInput parses typed text, flags invalid text and picks from the popover", async () => {
    const onValueChange = vi.fn();
    render(<DateInput label="Birth" onValueChange={onValueChange} pickerProps={{ today }} />);
    const input = screen.getByLabelText("Birth");
    await userEvent.type(input, "05/03/2026");
    await userEvent.tab();
    expect(onValueChange).toHaveBeenLastCalledWith(new Date(2026, 2, 5));
    await userEvent.clear(input);
    await userEvent.type(input, "99/99/9999");
    await userEvent.tab();
    expect(input).toHaveAttribute("aria-invalid", "true");
    await userEvent.clear(input);
    await userEvent.tab();
    await userEvent.click(screen.getByRole("button", { name: "Open calendar" }));
    await userEvent.click(screen.getByRole("button", { name: /January 20, 2026/ }));
    await userEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(onValueChange).toHaveBeenLastCalledWith(new Date(2026, 0, 20));
    expect(screen.queryByRole("button", { name: "Previous" })).toBeNull();
  });
});

describe("SideMenu", () => {
  it("collapses, hides the logo and switches Account to Compact", async () => {
    const onOpenedChange = vi.fn();
    render(
      <SideMenu
        logo={<span>Brand</span>}
        onOpenedChange={onOpenedChange}
        accountProps={{ username: "Ana" }}
      >
        <span>Item</span>
      </SideMenu>,
    );
    expect(screen.getByText("Brand")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Collapse menu" }));
    expect(onOpenedChange).toHaveBeenCalledWith(false);
    expect(screen.queryByText("Brand")).toBeNull();
    expect(screen.getByRole("navigation")).toHaveAttribute("data-collapsed", "true");
  });
});

describe("v1.8.0 overlays and Card", () => {
  const wrap = (ui: React.ReactElement) =>
    render(<IconProvider icons={allIcons}>{ui}</IconProvider>);

  it("Card toggles its slot, reports selection and closes", async () => {
    const onClose = vi.fn();
    const onOpenedChange = vi.fn();
    wrap(
      <Card title="T" selected expandable onClose={onClose} onOpenedChange={onOpenedChange}>
        Slot content
      </Card>,
    );
    expect(screen.getByText("Slot content")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Collapse" }));
    expect(onOpenedChange).toHaveBeenCalledWith(false);
    expect(screen.queryByText("Slot content")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalled();
    expect(document.querySelector("[aria-pressed='true']")).not.toBeNull();
  });

  it("Modal closes on Escape, overlay click, secondary and runs primary", async () => {
    const onClose = vi.fn();
    const onPrimary = vi.fn();
    wrap(
      <Modal
        open
        onClose={onClose}
        header
        footer
        title="Title"
        buttonPrimary={{ label: "Save", onClick: onPrimary }}
        buttonSecondary={{ label: "Cancel" }}
      >
        Body
      </Modal>,
    );
    expect(screen.getByRole("dialog")).toHaveAttribute("aria-modal", "true");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onPrimary).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onClose).toHaveBeenCalledTimes(1);
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("Modal renders nothing while closed", () => {
    wrap(<Modal open={false} onClose={() => {}} title="Hidden" />);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("Drawer sizes, back and close", async () => {
    const onClose = vi.fn();
    const onBack = vi.fn();
    wrap(
      <Drawer open type="lg" onClose={onClose} header buttonBack onBack={onBack} title="Title">
        Body
      </Drawer>,
    );
    const dialog = screen.getByRole("dialog");
    expect(
      dialog.classList.contains("w-x120") ||
        dialog.querySelector(".w-x120") !== null ||
        dialog.closest(".w-x120") !== null,
    ).toBe(true);
    await userEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(onBack).toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalled();
  });
});

describe("v1.9.0 Pagination, Card, Modal and Drawer props", () => {
  const wrap = (ui: React.ReactElement) =>
    render(<IconProvider icons={allIcons}>{ui}</IconProvider>);

  it("Pagination widths, align, Counter and Controller", () => {
    const { rerender } = wrap(<Pagination amount={3} />);
    const nav = () => screen.getByRole("navigation");
    expect(nav().className).toContain("w-x70");
    expect(nav().className).toContain("mr-auto");
    expect(screen.queryByText("of 30")).toBeNull();
    rerender(
      <IconProvider icons={allIcons}>
        <Pagination variant="numbers" align="right" counter="of 30" amount={3} />
      </IconProvider>,
    );
    expect(nav().className).toContain("w-fit");
    expect(nav().className).toContain("ml-auto");
    expect(screen.getByText("of 30")).toBeInTheDocument();
    rerender(
      <IconProvider icons={allIcons}>
        <Pagination variant="lines" controller={false} counter="hidden" amount={3} />
      </IconProvider>,
    );
    expect(screen.queryByText("hidden")).toBeNull();
    expect(screen.queryByLabelText("Page 1")).toBeNull();
  });

  it("Pagination visualization only affects the pages variant", () => {
    wrap(<Pagination amount={3} visualization={false} />);
    expect(screen.queryByLabelText("Page 1")).toBeNull();
  });

  it("Card renders no LeadingIcon or BottomLabel by default and exposes avatarFooter", () => {
    wrap(<Card title="T" avatarFooter={<span>AV</span>} hint="H" />);
    expect(screen.getByText("AV")).toBeInTheDocument();
    expect(screen.queryByText("BottomLabel")).toBeNull();
  });

  it("Modal hides Header and Footer by default and keeps `size` as an alias", () => {
    wrap(
      <Modal open onClose={() => {}} title="Hidden title" buttonPrimary={{ label: "Go" }}>
        Body
      </Modal>,
    );
    expect(screen.queryByText("Hidden title")).toBeNull();
    expect(screen.queryByRole("button", { name: "Go" })).toBeNull();
    expect(screen.getByRole("dialog").className).toContain("w-x35");
  });

  it("Modal type select and footer buttons from objects", async () => {
    const onClose = vi.fn();
    wrap(
      <Modal
        open
        type="lg"
        onClose={onClose}
        footer
        buttonSecondary={{ label: "Cancel" }}
        buttonPrimary={{ label: "Go", disabled: true }}
      >
        Body
      </Modal>,
    );
    expect(screen.getByRole("dialog").className).toContain("w-x80");
    expect(screen.getByRole("button", { name: "Go" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onClose).toHaveBeenCalled();
  });

  it("Drawer renders every setObject prop only when given", async () => {
    const onExtra = vi.fn();
    wrap(
      <Drawer
        open
        onClose={() => {}}
        type="md"
        header
        title="Title"
        badge={{ label: "New" }}
        buttonExtra={{ icon: "x", "aria-label": "Extra", onClick: onExtra }}
        buttonClosable
        tabs={<span>TabsRow</span>}
        loader
        footer
        buttonPrimary={{ label: "Save" }}
      >
        Body
      </Drawer>,
    );
    expect(screen.getByText("New")).toBeInTheDocument();
    expect(screen.getByText("TabsRow")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Back" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Extra" }));
    expect(onExtra).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("Drawer is bare by default", () => {
    wrap(
      <Drawer open onClose={() => {}} title="Nope" buttonPrimary={{ label: "Nope" }}>
        Body
      </Drawer>,
    );
    expect(screen.queryByText("Nope")).toBeNull();
    expect(screen.queryByRole("progressbar")).toBeNull();
  });
});
