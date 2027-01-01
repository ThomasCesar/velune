import { cn } from "cn";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
/**
 * --------------------------------------------------
 * how the options should be structured
 */
export type SelectorOptions = { [k: string]: string }
/**
 * -------------------------------------------------
 * Common props for single selectors
 */
type SelectorProps = {
  options: SelectorOptions,
  optionSelected?: string | null,
  onSelect: (v: string | null) => void,
  placeholder?: string
}
/**
 * -------------------------------------------------
 * Common props for multiple selector
 */
type MultiSelectorProps = {
  options: SelectorOptions,
  optionsSelected?: string[],
  onSelect: (v: string) => void,
  placeholder?: string
}
/**
 * ------------------------------------------------
 * Classic dropdown selector
 */
export function Selector({ options, optionSelected, onSelect, placeholder }: SelectorProps) {
  return (
    <Select items={options} defaultValue={optionSelected} onValueChange={onSelect}>
      <SelectTrigger className="w-full max-w-48" >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {Object.keys(options).map((k) => (
            <SelectItem key={k} value={k} >
              {options[k]}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
};
/**
 * ------------------------------------------------
 * Selector with badges
 */
export function BadgesSelector({ options, optionSelected, onSelect }: SelectorProps) {
  return (
    <div className="flex items-center justify-end flex-wrap gap-1">
      {Object.keys(options).map(k => <Badge variant={optionSelected === k ? "default" : "outline"} className="p-3 uppercase" key={k} onClick={() => onSelect(k)}>{options[k]}</Badge>)}
    </div>
  )
}
/**
 * ------------------------------------------------
 * multi-Selector with badges
 */
export function BadgesSelectorMultiple({ options, optionsSelected = [], onSelect, className, size = 'default' }: MultiSelectorProps & { className?: string, size?: 'default' | 'large' }) {
  const badgeClasses: Record<typeof size, string> = {
    default: 'p-3',
    large: 'p-4'
  }
  return (
    <div className={cn("flex items-center flex-wrap gap-1", className)}>
      {Object.keys(options).map(k => (
        <Badge
          variant={optionsSelected?.includes(k) ? "default" : "outline"}
          className={cn("uppercase", badgeClasses[size])}
          key={k}
          onClick={() => onSelect(k)}
        >
          {options[k]}
        </Badge>
      ))}
    </div>
  )
}