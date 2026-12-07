# Calculator Number - Oracle APEX Item Plug-in

A number field for Oracle APEX where users can type a simple expression such as `789*250-1000` and get the calculated result when they press **Enter** or leave the field.

![Demo](screenshots/demo.gif)

## Features

- Supports `+  -  *  /  ( )`, negative numbers and decimals
- Calculates on **Enter**, **Blur** or **Both**
- Configurable decimal places
- Optional hint under the field showing the expression and result (`789*250-1000 = 196250.00`)
- Invalid expression or divide by zero: red border, message, and the previous value is restored
- Commas are ignored (`1,200+300` works)
- No `eval()`. A small built-in parser is used, so only numbers and `+ - * / ( )` are accepted
- Result is written to the item, so session state and Dynamic Actions (Change event) work normally

## Installation

1. In your app go to **Shared Components > Plug-ins > Import**
2. Upload `plugin/item_type_plugin_calculator_number.sql` (rename to your export file name)
3. Create or edit a page item and set **Type** to **Calculator Number**

## Attributes

| Attribute | Description | Default |
|---|---|---|
| Decimal Places | Number of decimals in the result | 2 |
| Calculate On | `ENTER`, `BLUR` or `BOTH` | BOTH |
| Show Expression Hint | Show `expression = result` under the field | Yes |

## Usage example

| Typed | Result (2 decimals) |
|---|---|
| `12*5+3` | `63.00` |
| `(1200+300)/2` | `750.00` |
| `789*250-1000` | `196250.00` |
| `10/0` | error, old value kept |

## Known limitations (v1.0)

- Works as a **page item**. Interactive Grid column support is planned for the next release
- Only basic arithmetic. No functions (`sqrt`, `%` etc.)

## Roadmap

- v2.0: Interactive Grid column support
- Optional Lakh-Crore (12,34,567) output formatting

## Tested on

Oracle APEX 26.x (Universal Theme)

## License

MIT. See [LICENSE](LICENSE).
