import { useLingui } from "@lingui/react/macro";
import { Trans } from "@lingui/react/macro";
import { useAtom } from "@tanstack/react-store";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

import { searchValueAtom } from "../store";

export function SearchField() {
  const { t } = useLingui();

  const [searchValue, setSearchValue] = useAtom(searchValueAtom);
  const [search, setSearch] = useState(searchValue);
  const [searchLengthTooltipOpen, setSearchLengthToolipOpen] = useState(false);

  function onSearch() {
    if (search.length === 1) {
      setSearchLengthToolipOpen(true);
      return;
    }
    setSearchLengthToolipOpen(false);
    setSearchValue(search);
  }

  return (
    <form
      className="order-1 md:order-2 col-span-2 w-full md:max-w-lg"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
    >
      <Field>
        <ButtonGroup>
          <Input
            id="input-button-group"
            placeholder={t`Search events...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Tooltip open={searchLengthTooltipOpen}>
            <TooltipTrigger
              render={
                <Button type="submit" variant="outline">
                  <Trans>Search</Trans>
                </Button>
              }
            />
            <TooltipContent>
              <span>
                <Trans>Enter at least 2 characters.</Trans>
              </span>
            </TooltipContent>
          </Tooltip>
        </ButtonGroup>
      </Field>
    </form>
  );
}
