import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CAN_REDO_COMMAND,
  CAN_UNDO_COMMAND,
  REDO_COMMAND,
  UNDO_COMMAND,
  SELECTION_CHANGE_COMMAND,
  FORMAT_TEXT_COMMAND,
  FORMAT_ELEMENT_COMMAND,
  $getSelection,
  $isRangeSelection,
  $createParagraphNode,
  $getNodeByKey,
} from "lexical";
import { $isLinkNode, TOGGLE_LINK_COMMAND } from "@lexical/link";
import {
  $isParentElementRTL,
  $wrapNodes,
  $isAtNodeEnd,
} from "@lexical/selection";
import { $getNearestNodeOfType, mergeRegister } from "@lexical/utils";
import {
  INSERT_ORDERED_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  REMOVE_LIST_COMMAND,
  $isListNode,
  ListNode,
} from "@lexical/list";
import { createPortal } from "react-dom";
import {
  $createHeadingNode,
  $createQuoteNode,
  $isHeadingNode,
} from "@lexical/rich-text";
import {
  $createCodeNode,
  $isCodeNode,
  getDefaultCodeLanguage,
  getCodeLanguages,
} from "@lexical/code";

import styles from "../../styles/Lexical.module.css";
import ShowVisualOptions from "../VisualizationModal";

const LowPriority = 1;

const supportedBlockTypes = new Set([
  "paragraph",
  "quote",
  "code",
  "h1",
  "h2",
  "ul",
  "ol",
]);

const blockTypeToBlockName = {
  code: "Code Block",
  h1: "Large Heading",
  h2: "Small Heading",
  h3: "Heading",
  h4: "Heading",
  h5: "Heading",
  ol: "Numbered List",
  paragraph: "Normal",
  quote: "Quote",
  ul: "Bulleted List",
};

const FONT_FAMILY_OPTIONS = [
  ["Arial", "Arial"],
  ["Courier New", "Courier New"],
  ["Georgia", "Georgia"],
  ["Times New Roman", "Times New Roman"],
  ["Trebuchet MS", "Trebuchet MS"],
  ["Verdana", "Verdana"],
];

function Divider() {
  return <div className={styles.divider} />;
}

function positionEditorElement(editor, rect) {
  if (rect === null) {
    editor.style.opacity = "0";
    editor.style.top = "-1000px";
    editor.style.left = "-1000px";
  } else {
    editor.style.opacity = "1";
    editor.style.top = `${rect.top + rect.height + window.pageYOffset + 10}px`;
    editor.style.left = `${
      rect.left + window.pageXOffset - editor.offsetWidth / 2 + rect.width / 2
    }px`;
  }
}

function FloatingLinkEditor({ editor }) {
  const editorRef = useRef(null);
  const inputRef = useRef(null);
  const mouseDownRef = useRef(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [isEditMode, setEditMode] = useState(false);
  const [lastSelection, setLastSelection] = useState(null);

  const updateLinkEditor = useCallback(() => {
    const selection = $getSelection();
    if ($isRangeSelection(selection)) {
      const node = getSelectedNode(selection);
      const parent = node.getParent();
      if ($isLinkNode(parent)) {
        setLinkUrl(parent.getURL());
      } else if ($isLinkNode(node)) {
        setLinkUrl(node.getURL());
      } else {
        setLinkUrl("");
      }
    }
    const editorElem = editorRef.current;
    const nativeSelection = window.getSelection();
    const activeElement = document.activeElement;

    if (editorElem === null) {
      return;
    }

    const rootElement = editor.getRootElement();
    if (
      selection !== null &&
      !nativeSelection.isCollapsed &&
      rootElement !== null &&
      rootElement.contains(nativeSelection.anchorNode)
    ) {
      const domRange = nativeSelection.getRangeAt(0);
      let rect;
      if (nativeSelection.anchorNode === rootElement) {
        let inner = rootElement;
        while (inner.firstElementChild != null) {
          inner = inner.firstElementChild;
        }
        rect = inner.getBoundingClientRect();
      } else {
        rect = domRange.getBoundingClientRect();
      }

      if (!mouseDownRef.current) {
        positionEditorElement(editorElem, rect);
      }
      setLastSelection(selection);
    } else if (
      !activeElement ||
      activeElement.className !== styles["link-input"]
    ) {
      positionEditorElement(editorElem, null);
      setLastSelection(null);
      setEditMode(false);
      setLinkUrl("");
    }

    return true;
  }, [editor]);

  useEffect(() => {
    return mergeRegister(
      editor.registerUpdateListener(({ editorState }) => {
        editorState.read(() => {
          updateLinkEditor();
        });
      }),

      editor.registerCommand(
        SELECTION_CHANGE_COMMAND,
        () => {
          updateLinkEditor();
          return true;
        },
        LowPriority
      )
    );
  }, [editor, updateLinkEditor]);

  useEffect(() => {
    editor.getEditorState().read(() => {
      updateLinkEditor();
    });
  }, [editor, updateLinkEditor]);

  useEffect(() => {
    if (isEditMode && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditMode]);

  return (
    <div ref={editorRef} className={`${styles.link} ${styles.editor}`}>
      {isEditMode ? (
        <input
          ref={inputRef}
          className={styles["link-input"]}
          value={linkUrl}
          onChange={(event) => {
            setLinkUrl(event.target.value);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              if (lastSelection !== null) {
                if (linkUrl !== "") {
                  editor.dispatchCommand(TOGGLE_LINK_COMMAND, linkUrl);
                }
                setEditMode(false);
              }
            } else if (event.key === "Escape") {
              event.preventDefault();
              setEditMode(false);
            }
          }}
        />
      ) : (
        <>
          <div className={styles["link-input"]}>
            <a href={linkUrl} target="_blank" rel="noopener noreferrer">
              {linkUrl}
            </a>
            <div
              className={styles["link-edit"]}
              role="button"
              tabIndex={0}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                setEditMode(true);
              }}
            />
          </div>
        </>
      )}
    </div>
  );
}

// function FontDropDown({ editor, value, style, disabled = false }) {
//   const handleClick = useCallback(
//     (option) => {
//       editor.update(() => {
//         const selection = $getSelection();
//         if (selection !== null) {
//           $patchStyleText(selection, {
//             [style]: option,
//           });
//         }
//       });
//     },
//     [editor, style]
//   );

//   const buttonAriaLabel =
//     style === "font-family"
//       ? "Formatting options for font family"
//       : "Formatting options for font size";

//   return (
//     <DropDown
//       disabled={disabled}
//       buttonClassName={"toolbar-item " + style}
//       buttonLabel={value}
//       buttonIconClassName={
//         style === "font-family" ? "icon block-type font-family" : ""
//       }
//       buttonAriaLabel={buttonAriaLabel}
//     >
//       {(style === "font-family" ? FONT_FAMILY_OPTIONS : FONT_SIZE_OPTIONS).map(
//         ([option, text]) => (
//           <DropDownItem
//             className={`item ${dropDownActiveClass(value === option)} ${
//               style === "font-size" ? "fontsize-item" : ""
//             }`}
//             onClick={() => handleClick(option)}
//             key={option}
//           >
//             <span className="text">{text}</span>
//           </DropDownItem>
//         )
//       )}
//     </DropDown>
//   );
// }

function Select({ onChange, className, options, value }) {
  return (
    <select className={className} onChange={onChange} value={value}>
      <option hidden={true} value="" />
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

function getSelectedNode(selection) {
  const anchor = selection.anchor;
  const focus = selection.focus;
  const anchorNode = selection.anchor.getNode();
  const focusNode = selection.focus.getNode();
  if (anchorNode === focusNode) {
    return anchorNode;
  }
  const isBackward = selection.isBackward();
  if (isBackward) {
    return $isAtNodeEnd(focus) ? anchorNode : focusNode;
  } else {
    return $isAtNodeEnd(anchor) ? focusNode : anchorNode;
  }
}

function BlockOptionsDropdownList({
  editor,
  blockType,
  toolbarRef,
  setShowBlockOptionsDropDown,
}) {
  const dropDownRef = useRef(null);
  console.log("editor", editor);
  useEffect(() => {
    const toolbar = toolbarRef.current;
    const dropDown = dropDownRef.current;

    if (toolbar !== null && dropDown !== null) {
      const { top, left } = toolbar.getBoundingClientRect();
      dropDown.style.top = `${top + 40}px`;
      dropDown.style.left = `${left}px`;
    }
  }, [dropDownRef, toolbarRef]);

  useEffect(() => {
    const dropDown = dropDownRef.current;
    const toolbar = toolbarRef.current;

    if (dropDown !== null && toolbar !== null) {
      const handle = (event) => {
        const target = event.target;

        if (!dropDown.contains(target) && !toolbar.contains(target)) {
          setShowBlockOptionsDropDown(false);
        }
      };
      document.addEventListener("click", handle);

      return () => {
        document.removeEventListener("click", handle);
      };
    }
  }, [dropDownRef, setShowBlockOptionsDropDown, toolbarRef]);

  const formatParagraph = () => {
    if (blockType !== "paragraph") {
      editor.update(() => {
        const selection = $getSelection();

        if ($isRangeSelection(selection)) {
          $wrapNodes(selection, () => $createParagraphNode());
        }
      });
    }
    setShowBlockOptionsDropDown(false);
  };

  const formatLargeHeading = () => {
    if (blockType !== "h1") {
      editor.update(() => {
        const selection = $getSelection();

        if ($isRangeSelection(selection)) {
          $wrapNodes(selection, () => $createHeadingNode("h1"));
        }
      });
    }
    setShowBlockOptionsDropDown(false);
  };

  const formatSmallHeading = () => {
    if (blockType !== "h2") {
      editor.update(() => {
        const selection = $getSelection();

        if ($isRangeSelection(selection)) {
          $wrapNodes(selection, () => $createHeadingNode("h2"));
        }
      });
    }
    setShowBlockOptionsDropDown(false);
  };

  const formatBulletList = () => {
    if (blockType !== "ul") {
      editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND);
    } else {
      editor.dispatchCommand(REMOVE_LIST_COMMAND);
    }
    setShowBlockOptionsDropDown(false);
  };

  const formatNumberedList = () => {
    if (blockType !== "ol") {
      editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND);
    } else {
      editor.dispatchCommand(REMOVE_LIST_COMMAND);
    }
    setShowBlockOptionsDropDown(false);
  };

  const formatQuote = () => {
    if (blockType !== "quote") {
      editor.update(() => {
        const selection = $getSelection();

        if ($isRangeSelection(selection)) {
          $wrapNodes(selection, () => $createQuoteNode());
        }
      });
    }
    setShowBlockOptionsDropDown(false);
  };

  const formatCode = () => {
    if (blockType !== "code") {
      editor.update(() => {
        const selection = $getSelection();

        if ($isRangeSelection(selection)) {
          $wrapNodes(selection, () => $createCodeNode());
        }
      });
    }
    setShowBlockOptionsDropDown(false);
  };

  return (
    <div className={styles.dropdown} ref={dropDownRef}>
      <button className={styles.item} onClick={formatParagraph}>
        <span className={`${styles.icon} ${styles.paragraph}`} />
        <span className={styles.text}>Normal</span>
        {blockType === "paragraph" && <span className={styles.active} />}
      </button>
      <button className={styles.item} onClick={formatLargeHeading}>
        <span className={`${styles.icon} ${styles["large-heading"]}`} />
        <span className={styles.text}>Large Heading</span>
        {blockType === "h1" && <span className={styles.active} />}
      </button>
      <button className={styles.item} onClick={formatSmallHeading}>
        <span className={`${styles.icon} ${styles["small-heading"]}`} />
        <span className={styles.text}>Small Heading</span>
        {blockType === "h2" && <span className={styles.active} />}
      </button>
      <button className={styles.item} onClick={formatBulletList}>
        <span className={`${styles.icon} ${styles["bullet-list"]}`} />
        <span className={styles.text}>Bullet List</span>
        {blockType === "ul" && <span className={styles.active} />}
      </button>
      <button className={styles.item} onClick={formatNumberedList}>
        <span className={`${styles.icon} ${styles["numbered-list"]}`} />
        <span className={styles.text}>Numbered List</span>
        {blockType === "ol" && <span className={styles.active} />}
      </button>
      <button className={styles.item} onClick={formatQuote}>
        <span className={`${styles.icon} ${styles.quote}`} />
        <span className={styles.text}>Quote</span>
        {blockType === "quote" && <span className={styles.active} />}
      </button>
      <button className={styles.item} onClick={formatCode}>
        <span className={`${styles.icon} ${styles.code}`} />
        <span className={styles.text}>Code Block</span>
        {blockType === "code" && <span className={styles.active} />}
      </button>
    </div>
  );
}

function FontFamilyDropdown({ editor, toolbarRef }) {
  const [showFontFamilyDropdown, setShowFontFamilyDropdown] = useState(false);
  const dropDownRef = useRef(null);
  console.log("editor", editor);

  useEffect(() => {
    const toolbar = toolbarRef.current;
    const dropDown = dropDownRef.current;

    if (toolbar !== null && dropDown !== null) {
      const { top, left } = toolbar.getBoundingClientRect();
      dropDown.style.top = `${top + 40}px`;
      dropDown.style.left = `${left}px`;
    }
  }, [dropDownRef, toolbarRef]);

  useEffect(() => {
    const dropDown = dropDownRef.current;
    const toolbar = toolbarRef.current;

    if (dropDown !== null && toolbar !== null) {
      const handle = (event) => {
        const target = event.target;

        if (!dropDown.contains(target) && !toolbar.contains(target)) {
          setShowFontFamilyDropdown(false);
        }
      };
      document.addEventListener("click", handle);

      return () => {
        document.removeEventListener("click", handle);
      };
    }
  }, [dropDownRef, setShowFontFamilyDropdown, toolbarRef]);

  const applyFontFamily = (fontFamily) => {
    console.log("edd", editor);
    // const { selection } = editor;
    // const selection = $getSelection();

    editor.update(() => {
      const selection = $getSelection();
      console.log("Selection", selection);

      setFontFamily(
        $getSelectionStyleValueForProperty(selection, "font-family", "Arial")
      );

      // if ($isRangeSelection(selection)) {
      //   $wrapNodes(selection, () => $createHeadingNode("h1"));
      // }
    });

    // if (selection) {
    //   editor.setNodeByKey(selection.anchor.key, {
    //     data: { fontFamily },
    //   });
    //   setShowFontFamilyDropdown(false);
    // } else {
    //   console.warn("No active selection to apply font family.");
    // }
  };

  return (
    <div className={styles.dropdown} ref={dropDownRef}>
      <button
        className="toolbar-item font-family-controls"
        onClick={() => setShowFontFamilyDropdown(!showFontFamilyDropdown)}
        aria-label="Font Family"
      >
        <span className="text">Font Family</span>
        <i className={styles["chevron-down"]} />
      </button>

      {showFontFamilyDropdown && (
        <div className="font-family-options">
          {FONT_FAMILY_OPTIONS.map(([label, fontFamily]) => (
            <button
              key={fontFamily}
              className="font-family-option"
              onClick={() => applyFontFamily(fontFamily)}
            >
              <span style={{ fontFamily }}>{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ToolbarPlugin({ onSelectState }) {
  const [editor] = useLexicalComposerContext();
  const toolbarRef = useRef(null);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [blockType, setBlockType] = useState("paragraph");
  const [selectedElementKey, setSelectedElementKey] = useState(null);
  const [showBlockOptionsDropDown, setShowBlockOptionsDropDown] =
    useState(false);
  const [codeLanguage, setCodeLanguage] = useState("");
  const [isRTL, setIsRTL] = useState(false);
  const [isLink, setIsLink] = useState(false);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [isStrikethrough, setIsStrikethrough] = useState(false);
  const [isCode, setIsCode] = useState(false);
  const [fontFamily, setFontFamily] = useState("Arial");
  const [showPopUp, setShowPopUp] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  // Callback function to receive selected values
  const handleOptionSelect = (selectedValues) => {
    console.log("selectedValuesjk", selectedValues);
    setSelectedOption(selectedValues);
    onSelectState(selectedValues);
  };

  const updateToolbar = useCallback(() => {
    const selection = $getSelection();
    if ($isRangeSelection(selection)) {
      const anchorNode = selection.anchor.getNode();
      const element =
        anchorNode.getKey() === "root"
          ? anchorNode
          : anchorNode.getTopLevelElementOrThrow();
      const elementKey = element.getKey();
      const elementDOM = editor.getElementByKey(elementKey);
      if (elementDOM !== null) {
        setSelectedElementKey(elementKey);
        if ($isListNode(element)) {
          const parentList = $getNearestNodeOfType(anchorNode, ListNode);
          const type = parentList ? parentList.getTag() : element.getTag();
          setBlockType(type);
        } else {
          const type = $isHeadingNode(element)
            ? element.getTag()
            : element.getType();
          setBlockType(type);
          if ($isCodeNode(element)) {
            setCodeLanguage(element.getLanguage() || getDefaultCodeLanguage());
          }
        }
      }
      // Update text format
      setIsBold(selection.hasFormat("bold"));
      setIsItalic(selection.hasFormat("italic"));
      setIsUnderline(selection.hasFormat("underline"));
      setIsStrikethrough(selection.hasFormat("strikethrough"));
      setIsCode(selection.hasFormat("code"));
      setIsRTL($isParentElementRTL(selection));

      // Update links
      const node = getSelectedNode(selection);
      const parent = node.getParent();
      if ($isLinkNode(parent) || $isLinkNode(node)) {
        setIsLink(true);
      } else {
        setIsLink(false);
      }
    }
  }, [editor]);

  useEffect(() => {
    return mergeRegister(
      editor.registerUpdateListener(({ editorState }) => {
        editorState.read(() => {
          updateToolbar();
        });
      }),
      editor.registerCommand(
        SELECTION_CHANGE_COMMAND,
        (_payload, newEditor) => {
          updateToolbar();
          return false;
        },
        LowPriority
      ),
      editor.registerCommand(
        CAN_UNDO_COMMAND,
        (payload) => {
          setCanUndo(payload);
          return false;
        },
        LowPriority
      ),
      editor.registerCommand(
        CAN_REDO_COMMAND,
        (payload) => {
          setCanRedo(payload);
          return false;
        },
        LowPriority
      )
    );
  }, [editor, updateToolbar]);

  const codeLanguges = useMemo(() => getCodeLanguages(), []);
  const onCodeLanguageSelect = useCallback(
    (e) => {
      editor.update(() => {
        if (selectedElementKey !== null) {
          const node = $getNodeByKey(selectedElementKey);
          if ($isCodeNode(node)) {
            node.setLanguage(e.target.value);
          }
        }
      });
    },
    [editor, selectedElementKey]
  );

  const insertLink = useCallback(() => {
    if (!isLink) {
      editor.dispatchCommand(TOGGLE_LINK_COMMAND, "https://");
    } else {
      editor.dispatchCommand(TOGGLE_LINK_COMMAND, null);
    }
  }, [editor, isLink]);

  const ShowVisualizations = () => {
    // return <ShowVisualOptions />;
  };

  return (
    <div className={styles.toolbar} ref={toolbarRef}>
      <button
        disabled={!canUndo}
        onClick={() => {
          editor.dispatchCommand(UNDO_COMMAND);
        }}
        className={`${styles["toolbar-item"]} ${styles["spaced"]}`}
        aria-label="Undo"
      >
        <i className={`${styles.format} ${styles.undo}`} />
      </button>
      <button
        disabled={!canRedo}
        onClick={() => {
          editor.dispatchCommand(REDO_COMMAND);
        }}
        className={styles["toolbar-item"]}
        aria-label="Redo"
      >
        <i className={`${styles["format"]} ${styles["redo"]}`} />
      </button>
      {/* <FontDropDown
        // disabled={!isEditable}
        style={"font-family"}
        value={fontFamily}
        editor={editor}
      /> */}
      <Divider />
      {supportedBlockTypes.has(blockType) && (
        <>
          <button
            className={`${styles["toolbar-item"]} ${styles["block-controls"]}`}
            onClick={() =>
              setShowBlockOptionsDropDown(!showBlockOptionsDropDown)
            }
            aria-label="Formatting Options"
          >
            <span
              className={`${styles["icon"]} ${styles["block-type"]} ${blockType}`}
            />
            <span className={styles["text"]}>
              {blockTypeToBlockName[blockType]}
            </span>
            <i className={styles["chevron-down"]} />
          </button>

          {showBlockOptionsDropDown &&
            createPortal(
              <BlockOptionsDropdownList
                editor={editor}
                blockType={blockType}
                toolbarRef={toolbarRef}
                setShowBlockOptionsDropDown={setShowBlockOptionsDropDown}
              />,
              document.body
            )}
          <Divider />
        </>
      )}

      {/* {supportedBlockTypes.has(blockType) && (
        <>
          <FontFamilyDropdown editor={editor} toolbarRef={toolbarRef} />
          <Divider />
        </>
      )} */}
      {blockType === "code" ? (
        <>
          <Select
            className={`${styles["toolbar-item"]} ${styles["code-language"]}`}
            onChange={onCodeLanguageSelect}
            options={codeLanguges}
            value={codeLanguage}
          />
          <i className={`${styles["chevron-down"]} ${styles["inside"]}`} />
        </>
      ) : (
        <>
          <button
            onClick={() => {
              editor.dispatchCommand(FORMAT_TEXT_COMMAND, "bold");
            }}
            className={`${styles["toolbar-item"]} ${styles["code-language"]} ${
              isBold ? " active" : ""
            }`}
            aria-label="Format Bold"
          >
            <i className={`${styles.format} ${styles.bold}`} />
          </button>
          <button
            onClick={() => {
              editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic");
            }}
            className={`${styles["toolbar-item"]} ${styles["spaced"]} ${
              isItalic ? "active" : ""
            }`}
            aria-label="Format Italics"
          >
            <i className={`${styles.format} ${styles.italic}`} />
          </button>
          <button
            onClick={() => {
              editor.dispatchCommand(FORMAT_TEXT_COMMAND, "underline");
            }}
            className={`${styles["toolbar-item"]} ${styles["spaced"]} ${
              isUnderline ? "active" : ""
            }`}
            aria-label="Format Underline"
          >
            <i className={`${styles.format} ${styles.underline}`} />
          </button>
          {/* <button
            onClick={() => {
              editor.dispatchCommand(FORMAT_TEXT_COMMAND, "strikethrough");
            }}
            className={`${styles["toolbar-item"]} ${styles["spaced"]} ${
              isStrikethrough ? "active" : ""
            }`}
            aria-label="Format Strikethrough"
          >
            <i className={`${styles.format} ${styles.strikethrough}`} />
          </button> */}
          {/* <button
            onClick={() => {
              editor.dispatchCommand(FORMAT_TEXT_COMMAND, "code");
            }}
            className={`${styles["toolbar-item"]} ${styles["spaced"]} ${
              isCode ? "active" : ""
            }`}
            aria-label="Insert Code"
          >
            <i className={`${styles.format} ${styles.code}`} />
          </button> */}
          <button
            onClick={insertLink}
            className={`${styles["toolbar-item"]} ${styles["spaced"]} ${
              isLink ? "active" : ""
            }`}
            aria-label="Insert Link"
          >
            <i className={`${styles.format} ${styles.link}`} />
          </button>
          {isLink &&
            createPortal(<FloatingLinkEditor editor={editor} />, document.body)}
          <Divider />
          <button
            onClick={() => {
              editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "left");
            }}
            className={`${styles["toolbar-item"]} ${styles.spaced}`}
            aria-label="Left Align"
          >
            <i className={`${styles.format} ${styles["left-align"]}`} />
          </button>
          <button
            onClick={() => {
              editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "center");
            }}
            className={`${styles["toolbar-item"]} ${styles.spaced}`}
            aria-label="Center Align"
          >
            <i className={`${styles.format} ${styles["center-align"]}`} />
          </button>
          <button
            onClick={() => {
              editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "right");
            }}
            className={`${styles["toolbar-item"]} ${styles.spaced}`}
            aria-label="Right Align"
          >
            <i className={`${styles.format} ${styles["center-align"]}`} />
          </button>
          <button
            onClick={() => {
              editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "justify");
            }}
            className={styles["toolbar-item"]}
            aria-label="Justify Align"
          >
            <i className={`${styles.format} ${styles["justify-align"]}`} />
          </button>{" "}
          {/* <button
            onClick={ShowVisualizations}
            className={styles["toolbar-item"]}
            aria-label="Add-Visuals"
          >
            <p style={{ color: "white" }}>Insert</p>
          </button>{" "} */}
          <ShowVisualOptions onSelect={handleOptionSelect} />
        </>
      )}
    </div>
  );
}
